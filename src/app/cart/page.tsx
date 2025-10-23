"use client";
import { renderTemplate } from "@/core/template/render";
import { useActiveLayout } from "@/core/theme/ThemeProvider";
import { REGIONS } from "@/themes/default/layout/regions";
import { Card, Button } from "flowbite-react";
import { Minus, Plus, Trash2 } from "lucide-react";

const cartItems = [
  {
    id: 1,
    name: "Nendoroid Gojo Satoru - Jujutsu Kaisen",
    price: 750000,
    quantity: 1,
    image: "/placeholder-gojo.jpg",
    series: "Jujutsu Kaisen"
  },
  {
    id: 2,
    name: "Nezuko Kamado Hoodie - Demon Slayer",
    price: 350000,
    quantity: 2,
    image: "/placeholder-nezuko.jpg",
    series: "Demon Slayer"
  }
];

function CartPage() {
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const shipping = subtotal > 500000 ? 0 : 25000;
  const total = subtotal + shipping;

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold font-outfit mb-2">🛒 Shopping Cart</h1>
        <p className="text-gray-600 dark:text-gray-400">Review your items and proceed to checkout</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-4">
          {cartItems.map((item) => (
            <Card key={item.id} className="p-4">
              <div className="flex items-center space-x-4">
                <div className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                  <span className="text-2xl">🎴</span>
                </div>
                
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900 dark:text-white">{item.name}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{item.series}</p>
                  <p className="text-lg font-bold text-purple-600 dark:text-purple-400">
                    Rp {item.price.toLocaleString()}
                  </p>
                </div>

                <div className="flex items-center space-x-3">
                  <button className="p-1 rounded border border-gray-300 dark:border-gray-600">
                    <Minus size={16} />
                  </button>
                  <span className="font-semibold w-8 text-center">{item.quantity}</span>
                  <button className="p-1 rounded border border-gray-300 dark:border-gray-600">
                    <Plus size={16} />
                  </button>
                </div>

                <button className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded">
                  <Trash2 size={18} />
                </button>
              </div>
            </Card>
          ))}
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <Card className="sticky top-24">
            <h3 className="font-bold text-lg mb-4">Order Summary</h3>
            
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span>Subtotal</span>
                <span>Rp {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Shipping</span>
                <span>{shipping === 0 ? 'FREE' : `Rp ${shipping.toLocaleString()}`}</span>
              </div>
              <div className="border-t pt-3 flex justify-between font-semibold">
                <span>Total</span>
                <span>Rp {total.toLocaleString()}</span>
              </div>
            </div>

            <Button color="purple" className="w-full mb-3 font-semibold">
              Proceed to Checkout
            </Button>
            
            <Button color="light" className="w-full py-2">
              Continue Shopping
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default function CartPageWrapper() {
  const Layout = useActiveLayout();
  
  return renderTemplate({
    layout: Layout,
    slots: {
      [REGIONS.main]: <CartPage />,
    },
  });
}