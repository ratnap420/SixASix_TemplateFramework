"use client";
import { renderTemplate } from "@/core/template/render";
import { useActiveLayout } from "@/core/theme/ThemeProvider";
import { REGIONS } from "@/themes/default/layout/regions";
import { Card, Badge, Button, Progress } from "flowbite-react";
import { Calendar, Users, Clock, Heart, AlertCircle } from "lucide-react";
import { useState } from "react";

const preOrderProducts = [
  {
    id: 1,
    name: "Jujutsu Kaisen Season 2 - Sukuna Figure",
    price: "Rp 1.200.000",
    originalPrice: "Rp 1.400.000",
    image: "/placeholder-sukuna.jpg",
    series: "Jujutsu Kaisen",
    releaseDate: "2024-03-15",
    preOrders: 89,
    maxPreOrders: 100,
    discount: "15%",
    description: "Highly detailed Sukuna figure from Jujutsu Kaisen Season 2",
    features: ["LED Base", "Interchangeable Hands", "Limited Edition Box"]
  },
  {
    id: 2,
    name: "Attack on Titan Final Season - Levi Ackerman",
    price: "Rp 950.000",
    originalPrice: "Rp 1.100.000",
    image: "/placeholder-levi.jpg", 
    series: "Attack on Titan",
    releaseDate: "2024-04-01",
    preOrders: 45,
    maxPreOrders: 150,
    discount: "10%",
    description: "Levi Ackerman in final battle pose with ODM gear",
    features: ["Dynamic Pose", "Weapon Set", "Collector's Certificate"]
  },
  {
    id: 3,
    name: "Demon Slayer - Mitsuri Kanroji Kimono Ver.",
    price: "Rp 780.000",
    originalPrice: "Rp 950.000",
    image: "/placeholder-mitsuri.jpg",
    series: "Demon Slayer",
    releaseDate: "2024-02-28",
    preOrders: 120,
    maxPreOrders: 200,
    discount: "20%",
    description: "Mitsuri Kanroji in beautiful kimono version",
    features: ["Silk Kimono", "Special Base", "Exclusive Art Card"]
  },
  {
    id: 4,
    name: "One Piece - Gear 5 Luffy Figure",
    price: "Rp 1.500.000",
    originalPrice: "Rp 1.800.000",
    image: "/placeholder-gear5.jpg",
    series: "One Piece",
    releaseDate: "2024-05-20",
    preOrders: 67,
    maxPreOrders: 120,
    discount: "18%",
    description: "Luffy in epic Gear 5 transformation pose",
    features: ["Light-up Effect", "Cloud Effects", "Limited Numbered"]
  },
  {
    id: 5,
    name: "Chainsaw Man - Makima Scale Figure",
    price: "Rp 890.000",
    originalPrice: "Rp 1.050.000",
    image: "/placeholder-makima.jpg",
    series: "Chainsaw Man",
    releaseDate: "2024-03-30",
    preOrders: 92,
    maxPreOrders: 130,
    discount: "12%",
    description: "Makima in elegant pose with contract demons",
    features: ["Detailed Base", "Multiple Faces", "Special Packaging"]
  },
  {
    id: 6,
    name: "Spy x Family - Bond Forger Plush",
    price: "Rp 320.000",
    originalPrice: "Rp 380.000",
    image: "/placeholder-bond.jpg",
    series: "Spy x Family",
    releaseDate: "2024-02-15",
    preOrders: 156,
    maxPreOrders: 250,
    discount: "25%",
    description: "Giant Bond Forger plush - super soft and cuddly",
    features: ["Premium Material", "60cm Size", "Limited Edition"]
  }
];

function PreOrderGrid() {
  const [wishlist, setWishlist] = useState<number[]>([]);

  const toggleWishlist = (productId: number) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  const calculateDaysLeft = (releaseDate: string) => {
    const today = new Date();
    const release = new Date(releaseDate);
    const diffTime = release.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  return (
    <div className="space-y-8">
      <div className="text-center space-y-4">
        <div className="inline-flex items-center gap-2 bg-purple-100 dark:bg-purple-900 text-purple-800 dark:text-purple-200 px-4 py-2 rounded-full text-sm font-medium mb-4">
          <Calendar size={16} />
          Limited Pre-order Period - Don't Miss Out!
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white font-outfit">
          📦 Pre-order Now
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Secure your exclusive anime figures before they're gone! Limited quantities available with special pre-order discounts.
        </p>
      </div>

      {/* Pre-order Benefits */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
        <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg text-center">
          <div className="text-2xl mb-2">💰</div>
          <h3 className="font-semibold text-green-800 dark:text-green-400">Early Bird Discount</h3>
          <p className="text-sm text-green-600 dark:text-green-300">Save up to 25% on pre-orders</p>
        </div>
        <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg text-center">
          <div className="text-2xl mb-2">🎁</div>
          <h3 className="font-semibold text-blue-800 dark:text-blue-400">Free Bonus Items</h3>
          <p className="text-sm text-blue-600 dark:text-blue-300">Exclusive pre-order bonuses</p>
        </div>
        <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg text-center">
          <div className="text-2xl mb-2">🚚</div>
          <h3 className="font-semibold text-orange-800 dark:text-orange-400">Priority Shipping</h3>
          <p className="text-sm text-orange-600 dark:text-orange-300">First to ship on release day</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {preOrderProducts.map((product) => {
          const progress = (product.preOrders / product.maxPreOrders) * 100;
          const daysLeft = calculateDaysLeft(product.releaseDate);
          const isAlmostGone = progress >= 80;
          const isLastFew = product.maxPreOrders - product.preOrders <= 10;
          
          return (
            <Card 
              key={product.id}
              className="hover:shadow-xl transition-all duration-300 border-2 border-purple-200 dark:border-purple-800 w-full max-w-sm relative"
            >
              {isAlmostGone && (
                <div className="absolute -top-2 -right-2 z-10">
                  <Badge color="red" className="text-xs font-semibold animate-pulse">
                    ⚠️ Almost Gone!
                  </Badge>
                </div>
              )}

              <div className="relative">
                <div className="relative overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800 aspect-square mb-4">
                  <div className="w-full h-full flex items-center justify-center text-4xl">
                    🎴
                  </div>
                  
                  <div className="absolute top-3 left-3">
                    <Badge color="purple" className="text-xs font-semibold">
                      Pre-order
                    </Badge>
                  </div>

                  <div className="absolute top-3 right-3">
                    <Badge color="red" className="text-xs font-semibold">
                      -{product.discount}
                    </Badge>
                  </div>

                  {/* Wishlist Button */}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    className={`absolute top-12 right-3 p-2 rounded-full transition-all ${
                      wishlist.includes(product.id)
                        ? "bg-red-500 text-white"
                        : "bg-white/90 dark:bg-gray-800/90 text-gray-600 hover:bg-red-500 hover:text-white"
                    }`}
                  >
                    <Heart size={16} fill={wishlist.includes(product.id) ? "currentColor" : "none"} />
                  </button>
                </div>

                <div className="space-y-4">
                  <div className="text-xs font-medium text-purple-600 dark:text-purple-400 uppercase tracking-wide">
                    {product.series}
                  </div>

                  <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2 leading-tight text-lg">
                    {product.name}
                  </h3>

                  <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                    {product.description}
                  </p>

                  {/* Features */}
                  <div className="flex flex-wrap gap-1">
                    {product.features.slice(0, 2).map((feature, index) => (
                      <span key={index} className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded">
                        {feature}
                      </span>
                    ))}
                    {product.features.length > 2 && (
                      <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded">
                        +{product.features.length - 2} more
                      </span>
                    )}
                  </div>

                  <div className="space-y-3">
                    {/* Progress Bar */}
                    <div>
                      <div className="flex justify-between text-xs text-gray-600 dark:text-gray-400 mb-1">
                        <span>Pre-orders: {product.preOrders}/{product.maxPreOrders}</span>
                        <span>{Math.round(progress)}% filled</span>
                      </div>
                      <Progress 
                        progress={progress} 
                        color={isAlmostGone ? "red" : "purple"}
                        size="sm"
                        className="bg-gray-200 dark:bg-gray-700"
                      />
                    </div>

                    {/* Time and Orders Info */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Clock size={14} />
                        <span>{daysLeft} days left</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                        <Users size={14} />
                        <span>{product.maxPreOrders - product.preOrders} left</span>
                      </div>
                    </div>

                    {/* Price and Button */}
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-2xl font-bold text-gray-900 dark:text-white">
                          {product.price}
                        </span>
                        {product.originalPrice && (
                          <span className="text-sm text-gray-500 dark:text-gray-400 line-through block">
                            {product.originalPrice}
                          </span>
                        )}
                      </div>
                      <Button color="purple" className="font-semibold">
                        Pre-order Now
                      </Button>
                    </div>

                    {isLastFew && (
                      <div className="flex items-center gap-2 text-xs text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 p-2 rounded">
                        <AlertCircle size={12} />
                        Only {product.maxPreOrders - product.preOrders} left at this price!
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Pre-order Info Section */}
      <div className="bg-gradient-to-r from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-2xl p-8">
        <h3 className="text-2xl font-bold font-outfit mb-4 text-center">How Pre-orders Work</h3>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-center">
          <div className="space-y-2">
            <div className="text-2xl">1️⃣</div>
            <h4 className="font-semibold">Pre-order Item</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Reserve your item with small deposit</p>
          </div>
          <div className="space-y-2">
            <div className="text-2xl">2️⃣</div>
            <h4 className="font-semibold">Secure Discount</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Get early bird pricing & bonuses</p>
          </div>
          <div className="space-y-2">
            <div className="text-2xl">3️⃣</div>
            <h4 className="font-semibold">Wait for Release</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">We handle production & shipping</p>
          </div>
          <div className="space-y-2">
            <div className="text-2xl">4️⃣</div>
            <h4 className="font-semibold">Receive First</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">Get item immediately on release</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PreOrderPage() {
  const Layout = useActiveLayout();
  
  return renderTemplate({
    layout: Layout,
    slots: {
      [REGIONS.header]: (
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl md:text-4xl font-bold font-outfit mb-2">Pre-order</h1>
            <p className="text-purple-100 text-lg">Secure exclusive figures before release - Limited quantities with special discounts!</p>
          </div>
        </div>
      ),
      [REGIONS.main]: <PreOrderGrid />,
    },
  });
}