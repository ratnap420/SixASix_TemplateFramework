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
  Badge, 
  Modal, 
  ModalHeader, 
  ModalBody, 
  TextInput, 
  Textarea, 
  Select 
} from "flowbite-react";
import { Plus, Edit, Trash2, Package, TrendingUp, Box, AlertCircle, Sparkles } from "lucide-react";

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  stock: number;
  category: string;
  series: string;
  badge?: string;
  badgeColor?: string;
  isActive: boolean;
}

export default function AdminPage() {
  const Layout = useActiveLayout();
  const [products, setProducts] = useState<Product[]>([]);
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    originalPrice: '',
    stock: '',
    category: '',
    series: '',
    badge: '',
    badgeColor: '',
    image: ''
  });

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      const data = await response.json();
      setProducts(data.products || []);
    } catch (error) {
      console.error('Failed to fetch products:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          price: parseFloat(formData.price),
          originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : null,
          stock: parseInt(formData.stock),
        }),
      });

      if (response.ok) {
        setShowModal(false);
        resetForm();
        fetchProducts();
      }
    } catch (error) {
      console.error('Failed to create product:', error);
    }
  };

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      originalPrice: '',
      stock: '',
      category: '',
      series: '',
      badge: '',
      badgeColor: '',
      image: ''
    });
    setEditingProduct(null);
  };

  const categories = [
    'Figures',
    'Apparel', 
    'Manga',
    'Accessories',
    'Pre-order'
  ];

  const badgeColors = [
    'purple', 'green', 'red', 'blue', 'yellow', 'pink'
  ];

  const getTotalValue = () => {
    return products.reduce((total, product) => total + (product.price * product.stock), 0);
  };

  return renderTemplate({
    layout: Layout,
    slots: {
      [REGIONS.header]: (
        <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 text-white py-12 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-4 mb-3">
              <div className="p-3 bg-white/20 rounded-2xl backdrop-blur-sm">
                <Package className="text-white" size={32} />
              </div>
              <div>
                <h1 className="text-4xl md:text-5xl font-bold font-outfit mb-2 bg-gradient-to-r from-white to-indigo-100 bg-clip-text text-transparent">
                  Admin Dashboard
                </h1>
                <p className="text-indigo-100 text-xl font-light">Manage your products and inventory</p>
              </div>
            </div>
          </div>
        </div>
      ),
      [REGIONS.main]: (
        <div className="space-y-8 py-6">
          {/* Enhanced Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/20">
              <div className="bg-blue-500/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Box className="text-blue-600 dark:text-blue-400" size={28} />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{products.length}</h3>
              <p className="text-gray-600 dark:text-gray-400 font-medium">Total Products</p>
            </Card>
            
            <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-green-50 to-emerald-100 dark:from-green-900/20 dark:to-emerald-900/20">
              <div className="bg-green-500/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <TrendingUp className="text-green-600 dark:text-green-400" size={28} />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {products.filter(p => p.stock > 0).length}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 font-medium">In Stock</p>
            </Card>
            
            <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-orange-50 to-amber-100 dark:from-orange-900/20 dark:to-amber-900/20">
              <div className="bg-orange-500/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <AlertCircle className="text-orange-600 dark:text-orange-400" size={28} />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {products.filter(p => p.stock === 0).length}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 font-medium">Out of Stock</p>
            </Card>
            
            <Card className="text-center border-0 shadow-lg hover:shadow-xl transition-all duration-300 bg-gradient-to-br from-purple-50 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20">
              <div className="bg-purple-500/10 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Sparkles className="text-purple-600 dark:text-purple-400" size={28} />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                {products.filter(p => p.badge === 'New').length}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 font-medium">New Arrivals</p>
            </Card>
          </div>

          {/* Products Table Section */}
          <Card className="border-0 shadow-lg">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8 p-2">
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">Product Management</h2>
                <p className="text-gray-600 dark:text-gray-400 mt-1">
                  Manage your product catalog and inventory
                </p>
              </div>
              <Button 
                onClick={() => setShowModal(true)} 
                className="flex items-center gap-2 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                size="lg"
              >
                <Plus size={18} />
                Add New Product
              </Button>
            </div>

            <div className="overflow-hidden rounded-2xl border border-gray-200 dark:border-gray-700">
              <Table hoverable className="mb-0">
                <TableHead className="bg-gray-50/80 dark:bg-gray-800/80 backdrop-blur-sm">
                  <TableRow>
                    <TableHeadCell className="font-semibold text-gray-900 dark:text-white py-4">
                      Product
                    </TableHeadCell>
                    <TableHeadCell className="font-semibold text-gray-900 dark:text-white">
                      Category
                    </TableHeadCell>
                    <TableHeadCell className="font-semibold text-gray-900 dark:text-white">
                      Price
                    </TableHeadCell>
                    <TableHeadCell className="font-semibold text-gray-900 dark:text-white">
                      Stock
                    </TableHeadCell>
                    <TableHeadCell className="font-semibold text-gray-900 dark:text-white">
                      Status
                    </TableHeadCell>
                    <TableHeadCell className="font-semibold text-gray-900 dark:text-white">
                      Actions
                    </TableHeadCell>
                  </TableRow>
                </TableHead>
                <TableBody className="divide-y divide-gray-200 dark:divide-gray-700 dark:bg-gray-900">
                  {products.map((product) => (
                    <TableRow 
                      key={product.id} 
                      className="bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
                    >                  
                      <TableCell className="py-4 font-medium text-gray-900 dark:text-white">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-indigo-500 rounded-lg flex items-center justify-center">
                            <Package size={16} className="text-white" />
                          </div>
                          <span className="font-semibold">{product.name}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200">
                          {product.category}
                        </span>
                      </TableCell>
                      <TableCell className="font-semibold text-gray-900 dark:text-white">
                        Rp {product.price.toLocaleString()}
                      </TableCell>
                      <TableCell>
                        <span className={`font-semibold ${
                          product.stock > 10 ? 'text-green-600 dark:text-green-400' : 
                          product.stock > 0 ? 'text-orange-600 dark:text-orange-400' : 
                          'text-red-600 dark:text-red-400'
                        }`}>
                          {product.stock}
                        </span>
                      </TableCell>
                      <TableCell>
                        <Badge 
                          color={product.stock > 0 ? "success" : "failure"}
                          className="rounded-full px-3 py-1 font-medium"
                        >
                          {product.stock > 0 ? "In Stock" : "Out of Stock"}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <div className="flex gap-2">
                          <Button 
                            size="xs" 
                            color="warning"
                            className="flex items-center gap-1 rounded-lg transition-all duration-200 hover:shadow-lg"
                          >
                            <Edit size={12} />
                            Edit
                          </Button>
                          <Button 
                            size="xs" 
                            color="failure"
                            className="flex items-center gap-1 rounded-lg transition-all duration-200 hover:shadow-lg"
                          >
                            <Trash2 size={12} />
                            Delete
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>

            {products.length === 0 && !loading && (
              <div className="text-center py-12">
                <Package className="mx-auto text-gray-400 mb-4" size={48} />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No products found</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">Get started by adding your first product</p>
                <Button 
                  onClick={() => setShowModal(true)}
                  className="flex items-center gap-2 mx-auto"
                >
                  <Plus size={16} />
                  Add Product
                </Button>
              </div>
            )}
          </Card>

          {/* Enhanced Add Product Modal */}
          <Modal 
            show={showModal} 
            onClose={() => { setShowModal(false); resetForm(); }} 
            size="4xl"
            className="backdrop-blur-sm"
          >
            <ModalHeader className="border-b border-gray-200 dark:border-gray-700 py-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-100 dark:bg-purple-900 rounded-lg">
                  <Package className="text-purple-600 dark:text-purple-400" size={20} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                  {editingProduct ? 'Edit Product' : 'Add New Product'}
                </h3>
              </div>
            </ModalHeader>
            <ModalBody className="py-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Product Name *
                    </label>
                    <TextInput
                      placeholder="Enter product name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      required
                      className="rounded-lg"
                    />
                  </div>
                  
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Category *
                    </label>
                    <Select
                      value={formData.category}
                      onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                      required
                      className="rounded-lg"
                    >
                      <option value="">Select Category</option>
                      {categories.map(category => (
                        <option key={category} value={category}>{category}</option>
                      ))}
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Price (Rp) *
                    </label>
                    <TextInput
                      type="number"
                      placeholder="Enter price"
                      value={formData.price}
                      onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                      required
                      className="rounded-lg"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Original Price (Rp)
                    </label>
                    <TextInput
                      type="number"
                      placeholder="Enter original price"
                      value={formData.originalPrice}
                      onChange={(e) => setFormData({ ...formData, originalPrice: e.target.value })}
                      className="rounded-lg"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Stock *
                    </label>
                    <TextInput
                      type="number"
                      placeholder="Enter stock quantity"
                      value={formData.stock}
                      onChange={(e) => setFormData({ ...formData, stock: e.target.value })}
                      required
                      className="rounded-lg"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Series
                    </label>
                    <TextInput
                      placeholder="Enter series"
                      value={formData.series}
                      onChange={(e) => setFormData({ ...formData, series: e.target.value })}
                      className="rounded-lg"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Badge
                    </label>
                    <TextInput
                      placeholder="Enter badge text"
                      value={formData.badge}
                      onChange={(e) => setFormData({ ...formData, badge: e.target.value })}
                      className="rounded-lg"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                      Badge Color
                    </label>
                    <Select
                      value={formData.badgeColor}
                      onChange={(e) => setFormData({ ...formData, badgeColor: e.target.value })}
                      className="rounded-lg"
                    >
                      <option value="">Select Color</option>
                      {badgeColors.map(color => (
                        <option key={color} value={color}>{color}</option>
                      ))}
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Description
                  </label>
                  <Textarea
                    placeholder="Enter product description"
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    rows={4}
                    className="rounded-lg resize-none"
                  />
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-gray-900 dark:text-white mb-2">
                    Image URL
                  </label>
                  <TextInput
                    placeholder="Enter image URL"
                    value={formData.image}
                    onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                    className="rounded-lg"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-6 border-t border-gray-200 dark:border-gray-700">
                  <Button 
                    color="gray" 
                    onClick={() => { setShowModal(false); resetForm(); }}
                    className="rounded-lg px-6"
                  >
                    Cancel
                  </Button>
                  <Button 
                    type="submit" 
                    className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 rounded-lg px-6 shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    {editingProduct ? 'Update Product' : 'Add Product'}
                  </Button>
                </div>
              </form>
            </ModalBody>
          </Modal>
        </div>
      ),
    },
  });
}