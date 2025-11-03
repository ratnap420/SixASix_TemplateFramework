import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

const GUEST_USER_ID = 'guest-user-123';

export async function GET(request: NextRequest) {
  try {
    const orders = await prisma.order.findMany({
      where: {
        userId: GUEST_USER_ID
      },
      include: {
        items: {
          include: {
            product: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    return NextResponse.json({ orders });
  } catch (error) {
    console.error('Failed to fetch orders:', error);
    return NextResponse.json(
      { error: 'Failed to fetch orders' },
      { status: 500 }
    );
  }
}