import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const CART_ID = 'guest-cart';

// PUT /api/cart/[id] - Update cart item quantity
export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { quantity } = await request.json();

    if (quantity < 1) {
      return NextResponse.json({ error: 'Quantity must be at least 1' }, { status: 400 });
    }

    const cart = await prisma.cart.findUnique({
      where: { id: CART_ID }
    });

    if (!cart) {
      return NextResponse.json({ error: 'Cart not found' }, { status: 404 });
    }

    // Check if item exists in cart
    const cartItem = await prisma.cartItem.findFirst({
      where: {
        id: params.id,
        cartId: cart.id
      },
      include: { product: true }
    });

    if (!cartItem) {
      return NextResponse.json({ error: 'Cart item not found' }, { status: 404 });
    }

    // Check stock
    if (cartItem.product.stock < quantity) {
      return NextResponse.json({ error: 'Insufficient stock' }, { status: 400 });
    }

    const updatedItem = await prisma.cartItem.update({
      where: {
        id: params.id,
        cartId: cart.id
      },
      data: { quantity },
      include: { product: true }
    });

    return NextResponse.json(updatedItem);
  } catch (error) {
    console.error('Failed to update cart item:', error);
    return NextResponse.json(
      { error: 'Failed to update cart item' },
      { status: 500 }
    );
  }
}

// DELETE /api/cart/[id] - Remove item from cart
export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const cart = await prisma.cart.findUnique({
      where: { id: CART_ID }
    });

    if (!cart) {
      return NextResponse.json({ error: 'Cart not found' }, { status: 404 });
    }

    await prisma.cartItem.delete({
      where: {
        id: params.id,
        cartId: cart.id
      }
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Failed to remove item from cart:', error);
    return NextResponse.json(
      { error: 'Failed to remove item from cart' },
      { status: 500 }
    );
  }
}