import express from "express";
import { PrismaClient } from "@prisma/client";
import cors from "cors";
import { auth } from "express-oauth2-jwt-bearer";

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json());

// Middleware to validate the access token
const requireAuth = auth({
  audience: process.env.AUTH0_AUDIENCE,
  issuerBaseURL: `https://${process.env.AUTH0_DOMAIN}/`,
  tokenSigningAlg: 'RS256', 
});

// Public Route: Fetch all products
app.get("/products", async (req, res) => {
  try {
    const products = await prisma.product.findMany();
    res.json(products);
  } catch (error) {
    console.error("Error fetching products:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Public Route: Fetch product details by ID
app.get("/products/:id", async (req, res) => {
  const productId = parseInt(req.params.id);
  if (isNaN(productId)) {
    return res.status(400).json({ error: "Invalid product ID" });
  }

  try {
    const product = await prisma.product.findUnique({
      where: { id: productId },
      include: {
        reviews: {
          include: {
            user: true, // Include user details for each review
          },
        },
        shops: true,
      },
    });

    if (!product) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(product);
  } catch (error) {
    console.error(`Error fetching product with ID ${productId}:`, error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// New Public Route: Fetch shops by product ID
app.get("/shops", async (req, res) => {
  const productId = parseInt(req.query.productId);
  if (isNaN(productId)) {
    return res.status(400).json({ error: "Invalid product ID" });
  }

  try {
    const shops = await prisma.shop.findMany({
      where: { productId },
    });

    if (!shops.length) {
      return res.status(404).json({ error: "No shops found for this product" });
    }

    res.json(shops);
  } catch (error) {
    console.error(`Error fetching shops for product ID ${productId}:`, error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Protected Route: Fetch reviews for a product
app.get("/products/:id/reviews", requireAuth, async (req, res) => {
  const productId = parseInt(req.params.id);
  if (isNaN(productId)) {
    return res.status(400).json({ error: "Invalid product ID" });
  }

  try {
    const reviews = await prisma.review.findMany({
      where: { productId },
      include: {
        user: true, // Include user details for each review
      },
    });
    res.json(reviews);
  } catch (error) {
    console.error(`Error fetching reviews for product ID ${productId}:`, error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Protected Route: Submit a new review for a product
app.post("/products/:id/reviews", requireAuth, async (req, res) => {
  const productId = parseInt(req.params.id);
  const { content, rating } = req.body;

  if (isNaN(productId)) {
    return res.status(400).json({ error: "Invalid product ID" });
  }

  if (!content || typeof rating !== 'number' || rating < 1 || rating > 5) {
    return res.status(400).json({ error: "Invalid review data" });
  }

  try {
    // Extract Auth0 user ID
    const auth0UserId = req.auth.payload.sub;

    // Ensure the user exists in the database
    let user = await prisma.user.findUnique({
      where: { auth0Id: auth0UserId },
    });

    // If the user doesn't exist, create a new user record
    if (!user) {
      const email = req.auth.payload.email || "";
      user = await prisma.user.create({
        data: {
          auth0Id: auth0UserId,
          email,
          name: req.auth.payload.name || "Anonymous",
        },
      });
    }

    // Create the review
    const newReview = await prisma.review.create({
      data: {
        content,
        rating,
        userId: user.id,
        productId,
      },
      include: {
        user: true, // Include user details in the response
      },
    });

    res.status(201).json(newReview);
  } catch (error) {
    console.error(`Error submitting review for product ID ${productId}:`, error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Protected Route: Fetch user profile
app.get("/profile", requireAuth, async (req, res) => {
  try {
    const auth0UserId = req.auth.payload.sub;
    const user = await prisma.user.findUnique({
      where: { auth0Id: auth0UserId },
    });

    if (!user) {
      return res.status(404).json({ error: "User profile not found" });
    }

    res.json(user);
  } catch (error) {
    console.error("Error fetching user profile:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Protected Route: Update user profile
app.put("/profile", requireAuth, async (req, res) => {
  const { name, email } = req.body;

  if (!name && !email) {
    return res.status(400).json({ error: "No profile data provided for update" });
  }

  try {
    const auth0UserId = req.auth.payload.sub;

    const updatedUser = await prisma.user.update({
      where: { auth0Id: auth0UserId },
      data: { name, email },
    });

    res.json(updatedUser);
  } catch (error) {
    console.error("Error updating user profile:", error);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Start the server
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => console.log(`API server running on http://localhost:${PORT}`));
