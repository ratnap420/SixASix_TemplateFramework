import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const GUEST_USER_ID = 'guest-user-123';

export async function POST(request: NextRequest) {
  try {
    const { shippingAddress, paymentMethod, customerInfo } = await request.json();

    // Get guest user's cart
    const cart = await prisma.cart.findUnique({
      where: { userId: GUEST_USER_ID },
      include: {
        items: {
          include: {
            product: true
          }
        }
      }
    });

    if (!cart || cart.items.length === 0) {
      return NextResponse.json({ error: 'Cart is empty' }, { status: 400 });
    }

    // Calculate total amount
    const totalAmount = cart.items.reduce((sum: any, item: any) => {
      return sum + (item.product.price * item.quantity);
    }, 0);

    // Create a simple address string instead of JSON
    const simpleAddress = `${shippingAddress.fullName}, ${shippingAddress.address}, ${shippingAddress.city}, ${shippingAddress.postalCode}`;

    // Create order
    const order = await prisma.order.create({
      data: {
        userId: GUEST_USER_ID,
        totalAmount,
        shippingAddress: simpleAddress, // Store as simple string
        paymentMethod,
        items: {
          create: cart.items.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.product.price
          }))
        }
      },
      include: {
        items: {
          include: {
            product: true
          }
        }
      }
    });

    // Update product stock
    for (const item of cart.items) {
      await prisma.product.update({
        where: { id: item.productId },
        data: {
          stock: {
            decrement: item.quantity
          }
        }
      });
    }

    // Clear cart
    await prisma.cartItem.deleteMany({
      where: { cartId: cart.id }
    });

    console.log('✅ Checkout successful, order created:', order.id);

    return NextResponse.json({
      success: true,
      order,
      message: 'Order created successfully'
    });

  } catch (error) {
    console.error('Failed to create order:', error);
    return NextResponse.json(
      { error: 'Failed to create order: ' + (error instanceof Error ? error.message : 'Unknown error') },
      { status: 500 }
    );
  }
}