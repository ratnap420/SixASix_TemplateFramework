"use client";
import { useState, useEffect } from 'react';
import { renderTemplate } from "@/core/template/render";
import { useActiveLayout } from "@/core/theme/ThemeProvider";
import { REGIONS } from "@/themes/default/layout/regions";
import { 
  Card, 
  Button, 
  Table, 
  TableHead, 
  TableHeadCell, 
  TableBody, 
  TableRow, 
  TableCell,
  TextInput,
  Textarea,
  Select,
  Alert,
  Spinner
} from "flowbite-react";
import { ShoppingCart, Package, Truck, CreditCard, ArrowLeft } from "lucide-react";

interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  product: {
    id: string;
    name: string;
    price: number;
    image?: string;
  };
}

interface Cart {
  id: string;
  items: CartItem[];
}

export default function CheckoutPage() {
  const Layout = useActiveLayout();
  const [cart, setCart] = useState<Cart | null>(null);
  const [loading, setLoading] = useState(true);
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    paymentMethod: 'credit_card'
  });

  useEffect(() => {
    fetchCart();
  }, []);

  const fetchCart = async () => {
    try {
      const response = await fetch('/api/cart');
      const cartData = await response.json();
      setCart(cartData);
    } catch (error) {
      console.error('Failed to fetch cart:', error);
      setError('Failed to load cart');
    } finally {
      setLoading(false);
    }
  };

  const handleCheckout = async (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setError(null);
    setSuccess(null);

    try {
      // Validate form
      if (!formData.fullName || !formData.email || !formData.address || !formData.city) {
        setError('Please fill in all required fields');
        return;
      }

      const checkoutData = {
        shippingAddress: {
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          postalCode: formData.postalCode
        },
        paymentMethod: formData.paymentMethod,
        customerInfo: {
          name: formData.fullName,
          email: formData.email
        }
      };

      const response = await fetch('/api/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(checkoutData),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Checkout failed');
      }

      const result = await response.json();
      setSuccess(`Order created successfully! Order ID: ${result.order.id}`);
      setTimeout(() => {
        window.location.href = '/orders';
      }, 2000);
      
      // Clear cart and form
      setCart(null);
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        postalCode: '',
        paymentMethod: 'credit_card'
      });

    } catch (error) {
      console.error('Checkout failed:', error);
      setError(`Checkout failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setProcessing(false);
    }
  };

  const calculateTotal = () => {
    if (!cart?.items) return 0;
    return cart.items.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  };

  if (loading) {
    return renderTemplate({
      layout: Layout,
      slots: {
        [REGIONS.main]: (
          <div className="flex justify-center items-center min-h-96">
            <Spinner size="xl" />
          </div>
        ),
      },
    });
  }

  if (!cart || cart.items.length === 0) {
    return renderTemplate({
      layout: Layout,
      slots: {
        [REGIONS.main]: (
          <div className="max-w-4xl mx-auto py-8 px-4">
            <div className="text-center py-12">
              <ShoppingCart className="mx-auto text-gray-400 mb-4" size={64} />
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Your cart is empty</h2>
              <p className="text-gray-600 dark:text-gray-400 mb-6">Add some items to your cart before checking out</p>
              <Button href="/" className="bg-purple-600 hover:bg-purple-700">
                Continue Shopping
              </Button>
            </div>
          </div>
        ),
      },
    });
  }

  return renderTemplate({
    layout: Layout,
    slots: {
      [REGIONS.header]: (
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl font-bold mb-2">Checkout</h1>
            <p className="text-indigo-100">Complete your purchase</p>
          </div>
        </div>
      ),
      [REGIONS.main]: (
        <div className="max-w-7xl mx-auto py-8 px-4">
          {error && (
            <Alert color="failure" className="mb-6">
              {error}
            </Alert>
          )}
          {success && (
            <Alert color="success" className="mb-6">
              {success}
            </Alert>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Shipping Information */}
            <div className="space-y-6">
              <Card>
                <div className="flex items-center gap-3 mb-4">
                  <Truck className="text-purple-600" size={24} />
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Shipping Information</h2>
                </div>
                <form onSubmit={handleCheckout} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Full Name *
                      </label>
                      <TextInput
                        value={formData.fullName}
                        onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Email *
                      </label>
                      <TextInput
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Phone Number
                    </label>
                    <TextInput
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Address *
                    </label>
                    <Textarea
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        City *
                      </label>
                      <TextInput
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Postal Code
                      </label>
                      <TextInput
                        value={formData.postalCode}
                        onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                      Payment Method *
                    </label>
                    <Select
                      value={formData.paymentMethod}
                      onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
                    >
                      <option value="credit_card">Credit Card</option>
                      <option value="bank_transfer">Bank Transfer</option>
                      <option value="e-wallet">E-Wallet</option>
                      <option value="cod">Cash on Delivery</option>
                    </Select>
                  </div>
                </form>
              </Card>
            </div>

            {/* Order Summary */}
            <div className="space-y-6">
              <Card>
                <div className="flex items-center gap-3 mb-4">
                  <Package className="text-purple-600" size={24} />
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">Order Summary</h2>
                </div>

                <div className="space-y-4">
                  {cart.items.map((item) => (
                    <div key={item.id} className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700">
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{item.product.name}</p>
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Rp {item.product.price.toLocaleString()} x {item.quantity}
                        </p>
                      </div>
                      <p className="font-semibold text-gray-900 dark:text-white">
                        Rp {(item.product.price * item.quantity).toLocaleString()}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-4 mt-4">
                  <div className="flex justify-between items-center text-lg font-bold">
                    <span>Total</span>
                    <span className="text-purple-600">Rp {calculateTotal().toLocaleString()}</span>
                  </div>
                </div>

                <Button
                  onClick={handleCheckout}
                  disabled={processing}
                  className="w-full mt-6 bg-purple-600 hover:bg-purple-700"
                >
                  {processing ? (
                    <>
                      <Spinner size="sm" className="mr-2" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <CreditCard size={16} className="mr-2" />
                      Complete Order
                    </>
                  )}
                </Button>

                <Button
                  href="/cart"
                  color="gray"
                  className="w-full mt-2"
                >
                  <ArrowLeft size={16} className="mr-2" />
                  Back to Cart
                </Button>
              </Card>
            </div>
          </div>
        </div>
      ),
    },
  });
}