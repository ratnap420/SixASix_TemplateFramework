"use client";
import { renderTemplate } from "@/core/template/render";
import { useActiveLayout } from "@/core/theme/ThemeProvider";
import { REGIONS } from "@/themes/default/layout/regions";
import { Card, Button } from "flowbite-react";
import { CheckCircle, Package, Home, ShoppingBag } from "lucide-react";
import { useSearchParams } from 'next/navigation';
import { useRouter } from 'next/navigation';

function OrderSuccessPage() {
  const searchParams = useSearchParams();
  const orderId = searchParams.get('id');
  const router = useRouter();

  return (
    <div className="max-w-2xl mx-auto text-center space-y-8 py-12">
      <div className="flex justify-center">
        <CheckCircle className="text-green-500 w-24 h-24" />
      </div>
      
      <div className="space-y-4">
        <h1 className="text-4xl font-bold font-outfit text-gray-900 dark:text-white">
          Order Confirmed!
        </h1>
        <p className="text-xl text-gray-600 dark:text-gray-400">
          Thank you for your purchase
        </p>
        {orderId && (
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Order ID: #{orderId}
          </p>
        )}
      </div>

      <Card className="text-left">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <Package className="text-purple-500 w-6 h-6" />
            <div>
              <h3 className="font-semibold">What's Next?</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                You will receive an email confirmation shortly with order details.
              </p>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Package className="text-blue-500 w-6 h-6" />
            <div>
              <h3 className="font-semibold">Shipping</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Your order will be processed within 24 hours and shipped within 2-3 business days.
              </p>
            </div>
          </div>
        </div>
      </Card>

      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button 
          color="purple" 
          className="flex items-center gap-2"
          onClick={() => router.push('/')}
        >
          <Home size={18} />
          Back to Home
        </Button>
        <Button 
          color="light" 
          className="flex items-center gap-2"
          onClick={() => router.push('/products')}
        >
          <ShoppingBag size={18} />
          Continue Shopping
        </Button>
      </div>
    </div>
  );
}

export default function OrderSuccessPageWrapper() {
  const Layout = useActiveLayout();
  
  return renderTemplate({
    layout: Layout,
    slots: {
      [REGIONS.main]: <OrderSuccessPage />,
    },
  });
}