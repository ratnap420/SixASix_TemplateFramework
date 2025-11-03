import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import bcrypt from 'bcryptjs';

export async function GET() {
  try {
    console.log('🚀 Starting database setup...');

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 12);
    
    const admin = await prisma.user.upsert({
      where: { email: 'admin@animerch.com' },
      update: {},
      create: {
        email: 'admin@animerch.com',
        name: 'Admin',
        password: hashedPassword,
        role: 'ADMIN'
      }
    });

    console.log('✅ Admin user created');

    // Create sample products
    const sampleProducts = [
      {
        name: "Nendoroid Gojo Satoru - Jujutsu Kaisen",
        description: "Highly detailed Gojo Satoru figure from Jujutsu Kaisen",
        price: 750000,
        originalPrice: 899000,
        category: "Figures",
        series: "Jujutsu Kaisen",
        stock: 15,
        badge: "Pre-order",
        badgeColor: "purple",
        features: "Interchangeable hands, Special base, Limited edition"
      },
      {
        name: "Demon Slayer Nezuko Hoodie",
        description: "Comfortable hoodie featuring Nezuko from Demon Slayer", 
        price: 350000,
        originalPrice: 450000,
        category: "Apparel",
        series: "Demon Slayer",
        stock: 25,
        badge: "Sale",
        badgeColor: "red",
        features: "Premium cotton, Unisex design, Official licensed"
      },
      {
        name: "One Piece Luffy Gear 5 Figure",
        description: "Epic Luffy in Gear 5 transformation",
        price: 1200000,
        originalPrice: 1500000,
        category: "Figures",
        series: "One Piece", 
        stock: 8,
        badge: "New",
        badgeColor: "blue",
        features: "Light-up effects, Dynamic pose, Limited edition"
      }
    ];

    for (const productData of sampleProducts) {
      await prisma.product.upsert({
        where: { name: productData.name },
        update: {},
        create: productData
      });
    }

    console.log('✅ Sample products created');

    return NextResponse.json({
      success: true,
      message: 'Database setup completed!',
      admin: {
        email: 'admin@animerch.com',
        password: 'admin123'
      }
    });

  } catch (error) {
    console.error('❌ Setup failed:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Setup failed',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}