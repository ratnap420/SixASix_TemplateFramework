"use client";
import { useState, useEffect } from 'react';
import { renderTemplate } from "@/core/template/render";
import { useActiveLayout } from "@/core/theme/ThemeProvider";
import { REGIONS } from "@/themes/default/layout/regions";
import { 
  Card, 
  Table, 
  TableHead, 
  TableHeadCell, 
  TableBody, 
  TableRow, 
  TableCell, 
  Badge,
  Button,
  Spinner,
  Alert
} from "flowbite-react";
import { Package, Calendar, DollarSign, Truck, CheckCircle, Clock, XCircle } from "lucide-react";

interface OrderItem {
  id: string;
  quantity: number;
  price: number;
  product: {
    id: string;
    name: string;
    image?: string;
  };
}

interface Order {
  id: string;
  totalAmount: number;
  status: string;
  paymentStatus: string;
  paymentMethod: string;
  shippingAddress: string;
  createdAt: string;
  items: OrderItem[];
}

export default function OrdersPage() {
  const Layout = useActiveLayout();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/orders');
      if (!response.ok) {
        throw new Error('Failed to fetch orders');
      }
      const data = await response.json();
      setOrders(data.orders || []);
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      setError('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'PENDING': return 'yellow';
      case 'PROCESSING': return 'blue';
      case 'SHIPPED': return 'purple';
      case 'DELIVERED': return 'green';
      case 'CANCELLED': return 'red';
      default: return 'gray';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'PENDING': return <Clock className="w-4 h-4" />;
      case 'PROCESSING': return <Package className="w-4 h-4" />;
      case 'SHIPPED': return <Truck className="w-4 h-4" />;
      case 'DELIVERED': return <CheckCircle className="w-4 h-4" />;
      case 'CANCELLED': return <XCircle className="w-4 h-4" />;
      default: return <Clock className="w-4 h-4" />;
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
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

  return renderTemplate({
    layout: Layout,
    slots: {
      [REGIONS.header]: (
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-3">
              <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
                <Package className="text-white" size={32} />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold mb-2">My Orders</h1>
                <p className="text-indigo-100 text-xl">Track your orders and view order history</p>
              </div>
            </div>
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

          {orders.length === 0 ? (
            <Card className="text-center py-12">
              <Package className="mx-auto text-gray-400 mb-4" size={64} />
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">No Orders Yet</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                You haven't placed any orders yet. Start shopping to see your orders here.
              </p>
              <Button href="/" className="bg-purple-600 hover:bg-purple-700 mx-auto">
                Start Shopping
              </Button>
            </Card>
          ) : (
            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Order History ({orders.length})
                </h2>
              </div>

              <Card>
                <div className="overflow-x-auto">
                  <Table hoverable>
                    <TableHead>
                      <TableRow>
                        <TableHeadCell>Order ID</TableHeadCell>
                        <TableHeadCell>Date</TableHeadCell>
                        <TableHeadCell>Items</TableHeadCell>
                        <TableHeadCell>Total</TableHeadCell>
                        <TableHeadCell>Status</TableHeadCell>
                        <TableHeadCell>Payment</TableHeadCell>
                        <TableHeadCell>Actions</TableHeadCell>
                      </TableRow>
                    </TableHead>
                    <TableBody className="divide-y">
                      {orders.map((order) => (
                        <TableRow key={order.id} className="bg-white dark:border-gray-700 dark:bg-gray-800">
                          <TableCell className="font-mono text-sm text-gray-900 dark:text-white">
                            {order.id.slice(-8).toUpperCase()}
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4 text-gray-500" />
                              <span className="text-sm">{formatDate(order.createdAt)}</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm text-gray-900 dark:text-white">
                              {order.items.length} item{order.items.length > 1 ? 's' : ''}
                            </div>
                            <div className="text-xs text-gray-500">
                              {order.items[0]?.product.name}
                              {order.items.length > 1 && ` +${order.items.length - 1} more`}
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <DollarSign className="w-4 h-4 text-green-600" />
                              <span className="font-semibold text-gray-900 dark:text-white">
                                Rp {order.totalAmount.toLocaleString()}
                              </span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <Badge 
                              color={getStatusColor(order.status)} 
                              className="flex items-center gap-1 w-fit"
                            >
                              {getStatusIcon(order.status)}
                              {order.status.charAt(0) + order.status.slice(1).toLowerCase()}
                            </Badge>
                          </TableCell>
                          <TableCell>
                            <Badge 
                              color={order.paymentStatus === 'PAID' ? 'green' : 'yellow'}
                              className="capitalize"
                            >
                              {order.paymentStatus.toLowerCase()}
                            </Badge>
                            <div className="text-xs text-gray-500 mt-1 capitalize">
                              {order.paymentMethod?.replace('_', ' ') || 'N/A'}
                            </div>
                          </TableCell>
                          <TableCell>
                            <Button 
                              size="xs" 
                              color="gray"
                              onClick={() => {
                                // For now, just show order details in alert
                                const orderDetails = order.items.map(item => 
                                  `${item.product.name} x${item.quantity} - Rp ${(item.price * item.quantity).toLocaleString()}`
                                ).join('\n');
                                
                                alert(`Order Details:\n\n${orderDetails}\n\nTotal: Rp ${order.totalAmount.toLocaleString()}\nStatus: ${order.status}\nShipping: ${order.shippingAddress}`);
                              }}
                            >
                              View Details
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </Card>

              {/* Order Statistics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="text-center">
                  <div className="bg-blue-100 dark:bg-blue-900 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Package className="text-blue-600 dark:text-blue-400" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {orders.length}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">Total Orders</p>
                </Card>

                <Card className="text-center">
                  <div className="bg-green-100 dark:bg-green-900 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <CheckCircle className="text-green-600 dark:text-green-400" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {orders.filter(o => o.status === 'DELIVERED').length}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">Delivered</p>
                </Card>

                <Card className="text-center">
                  <div className="bg-yellow-100 dark:bg-yellow-900 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Clock className="text-yellow-600 dark:text-yellow-400" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {orders.filter(o => o.status === 'PENDING' || o.status === 'PROCESSING').length}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">In Progress</p>
                </Card>

                <Card className="text-center">
                  <div className="bg-purple-100 dark:bg-purple-900 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                    <DollarSign className="text-purple-600 dark:text-purple-400" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                    Rp {orders.reduce((total, order) => total + order.totalAmount, 0).toLocaleString()}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">Total Spent</p>
                </Card>
              </div>
            </div>
          )}
        </div>
      ),
    },
  });
}