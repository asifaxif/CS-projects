import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
  await prisma.product.createMany({
    data: [
      {
        name: 'Product 1',
        description: 'Description for Product 1',
        price: 19.99,
        imageUrl: 'https://via.placeholder.com/150', // Example image URL
      },
      {
        name: 'Product 2',
        description: 'Description for Product 2',
        price: 29.99,
        imageUrl: 'https://via.placeholder.com/150', // Example image URL
      },
      {
        name: 'Product 3',
        description: 'Description for Product 3',
        price: 39.99,
        imageUrl: 'https://via.placeholder.com/150', // Example image URL
      },
    ],
  });

  await prisma.shop.createMany({
    data: [
      {
        name: 'Shop 1',
        latitude: 37.7749,
        longitude: -122.4194,
        productId: 1,
      },
      {
        name: 'Shop 2',
        latitude: 34.0522,
        longitude: -118.2437,
        productId: 2,
      },
      {
        name: 'Shop 3',
        latitude: 40.7128,
        longitude: -74.0060,
        productId: 3,
      },
    ],
  });

  console.log('Seed data added successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
