import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function addData() {
  try {
    // Step 1: Add new products and get their IDs
    const product1 = await prisma.product.create({
      data: {
        name: 'Apple iPhone 13',
        description: 'Latest model of Apple iPhone with A15 Bionic chip.',
        price: 799.00,
        imageUrl: 'https://boltmobile.ca/wp-content/uploads/2021/09/apple-iphone-13-boltmobile-midnight.jpg',
      }
    });

    const product2 = await prisma.product.create({
      data: {
        name: 'Samsung Galaxy S21',
        description: 'Samsung flagship smartphone with advanced features.',
        price: 699.99,
        imageUrl: 'https://i0.wp.com/mrbot.ca/wp-content/uploads/2023/08/s21plus-3.png?fit=717%2C895&ssl=1',
      }
    });

    const product3 = await prisma.product.create({
      data: {
        name: 'Sony WH-1000XM4',
        description: 'Industry-leading noise-canceling over-ear headphones.',
        price: 349.99,
        imageUrl: 'https://www.sony.ca/image/5d02da5df552836db894cead8a68f5f3?fmt=pjpeg&wid=330&bgcolor=FFFFFF&bgc=FFFFFF',
      }
    });


    console.log('Added new products.');

    // Step 2: Add shops related to products using the product IDs
    await prisma.shop.createMany({
      data: [
        {
          name: 'Apple Store - New York',
          latitude: 40.7614327,
          longitude: -73.9776216,
          productId: product1.id,
        },
        {
          name: 'Samsung Store - Los Angeles',
          latitude: 34.052235,
          longitude: -118.243683,
          productId: product2.id,
        },
        {
          name: 'Sony Store - London',
          latitude: 51.507351,
          longitude: -0.127758,
          productId: product3.id,
        },
      ],
    });
    console.log('Added shops.');

    console.log('Data addition completed successfully.');
  } catch (error) {
    console.error('Error during data addition:', error);
  } finally {
    await prisma.$disconnect();
  }
}

addData();
