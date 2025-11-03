import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const GUEST_USER_ID = 'guest-user-123';
const GUEST_EMAIL = 'guest@example.com';

// Helper to get or create guest user
async function getOrCreateGuestUser() {
  try {
    // Try to find existing guest user
    let guestUser = await prisma.user.findUnique({
      where: { id: GUEST_USER_ID }
    });

    // If not found, create one
    if (!guestUser) {
      guestUser = await prisma.user.create({
        data: {
          id: GUEST_USER_ID,
          email: GUEST_EMAIL,
          name: 'Guest User',
          password: 'guest-password-123', // Simple password for guest
          role: 'CUSTOMER'
        }
      });
      console.log('✅ Guest user created');
    }

    return guestUser;
  } catch (error) {
    console.error('Failed to get/create guest user:', error);
    throw error;
  }
}

// GET /api/cart - Get cart
export async function GET() {
  try {
    const guestUser = await getOrCreateGuestUser();
    
    let cart = await prisma.cart.findUnique({
      where: { userId: guestUser.id },
      include: {
        items: {
          include: {
            product: true
          }
        }
      }
    });

    // Create cart if it doesn't exist
    if (!cart) {
      cart = await prisma.cart.create({
        data: { 
          userId: guestUser.id
        },
        include: {
          items: {
            include: {
              product: true
            }
          }
        }
      });
      console.log('✅ Guest cart created');
    }

    return NextResponse.json(cart);
  } catch (error) {
    console.error('Failed to fetch cart:', error);
    return NextResponse.json(
      { error: 'Failed to fetch cart: ' + (error instanceof Error ? error.message : 'Unknown error') },
      { status: 500 }
    );
  }
}

// POST /api/cart - Add item to cart
export async function POST(request: NextRequest) {
  try {
    const guestUser = await getOrCreateGuestUser();
    const { productId, quantity = 1 } = await request.json();

    console.log('Adding to cart:', { productId, quantity });

    // Check if product exists and has stock
    const product = await prisma.product.findUnique({
      where: { id: productId }
    });

    if (!product) {
      return NextResponse.json({ error: 'Product not found' }, { status: 404 });
    }

    if (product.stock < quantity) {
      return NextResponse.json({ error: 'Insufficient stock' }, { status: 400 });
    }

    // Get or create cart
    let cart = await prisma.cart.findUnique({
      where: { userId: guestUser.id }
    });

    if (!cart) {
      cart = await prisma.cart.create({
        data: { 
          userId: guestUser.id
        }
      });
      console.log('✅ Cart created for guest user');
    }

    // Check if item already in cart
    const existingItem = await prisma.cartItem.findUnique({
      where: {
        cartId_productId: {
          cartId: cart.id,
          productId
        }
      }
    });

    if (existingItem) {
      // Update quantity
      const updatedItem = await prisma.cartItem.update({
        where: { id: existingItem.id },
        data: { quantity: existingItem.quantity + quantity },
        include: { product: true }
      });

      console.log('✅ Cart item quantity updated');
      return NextResponse.json(updatedItem);
    } else {
      // Add new item
      const newItem = await prisma.cartItem.create({
        data: {
          cartId: cart.id,
          productId,
          quantity
        },
        include: { product: true }
      });

      console.log('✅ New item added to cart');
      return NextResponse.json(newItem);
    }
  } catch (error) {
    console.error('Failed to add item to cart:', error);
    return NextResponse.json(
      { error: 'Failed to add item to cart: ' + (error instanceof Error ? error.message : 'Unknown error') },
      { status: 500 }
    );
  }
}

// DELETE /api/cart - Clear entire cart
export async function DELETE() {
  try {
    const guestUser = await getOrCreateGuestUser();
    
    const cart = await prisma.cart.findUnique({
      where: { userId: guestUser.id },
      include: { items: true }
    });

    if (!cart) {
      return NextResponse.json({ error: 'Cart not found' }, { status: 404 });
    }

    // Delete all cart items
    await prisma.cartItem.deleteMany({
      where: { cartId: cart.id }
    });

    console.log('✅ Cart cleared');
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to clear cart:', error);
    return NextResponse.json(
      { error: 'Failed to clear cart' },
      { status: 500 }
    );
  }
}