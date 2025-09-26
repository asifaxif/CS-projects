import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function deleteData() {
  try {
    // Delete all reviews first (due to foreign key constraints)
    await prisma.review.deleteMany();
    console.log('Deleted all reviews.');

    // Delete all shops
    await prisma.shop.deleteMany();
    console.log('Deleted all shops.');

    // Delete all products
    await prisma.product.deleteMany();
    console.log('Deleted all products.');

    console.log('Data deletion completed successfully.');
  } catch (error) {
    console.error('Error during data deletion:', error);
  } finally {
    await prisma.$disconnect();
  }
}

deleteData();
