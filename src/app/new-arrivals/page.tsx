"use client";
import { renderTemplate } from "@/core/template/render";
import { useActiveLayout } from "@/core/theme/ThemeProvider";
import { REGIONS } from "@/themes/default/layout/regions";
import { Card, Badge, Button } from "flowbite-react";
import { Star, ShoppingCart, Clock, Heart } from "lucide-react";
import { useState } from "react";

const newProducts = [
  {
    id: 1,
    name: "Gojo Satoru Nendoroid - Limited Edition",
    price: "Rp 850.000",
    originalPrice: "Rp 1.000.000",
    image: "/placeholder-gojo.jpg",
    series: "Jujutsu Kaisen",
    badge: "Just Released",
    badgeColor: "green",
    rating: 4.9,
    reviews: 128,
    daysAgo: 2,
    stock: 15
  },
  {
    id: 2,
    name: "Demon Slayer Hashira Training Arc Hoodie",
    price: "Rp 420.000",
    originalPrice: "Rp 520.000",
    image: "/placeholder-hashira.jpg",
    series: "Demon Slayer",
    badge: "New",
    badgeColor: "blue",
    rating: 4.8,
    reviews: 89,
    daysAgo: 5,
    stock: 25
  },
  {
    id: 3,
    name: "One Piece Egghead Arc Figure Set",
    price: "Rp 1.500.000",
    originalPrice: "Rp 1.800.000",
    image: "/placeholder-egghead.jpg",
    series: "One Piece",
    badge: "Hot",
    badgeColor: "red",
    rating: 4.7,
    reviews: 67,
    daysAgo: 1,
    stock: 8
  },
  {
    id: 4,
    name: "Chainsaw Man Pochita Plush - Cuddle Version",
    price: "Rp 280.000",
    originalPrice: "Rp 350.000",
    image: "/placeholder-pochita.jpg",
    series: "Chainsaw Man",
    badge: "New",
    badgeColor: "purple",
    rating: 4.9,
    reviews: 203,
    daysAgo: 3,
    stock: 30
  },
  {
    id: 5,
    name: "Spy x Family Anya Forger Nendoroid",
    price: "Rp 720.000",
    originalPrice: "Rp 850.000",
    image: "/placeholder-anya.jpg",
    series: "Spy x Family",
    badge: "Just Released",
    badgeColor: "green",
    rating: 4.8,
    reviews: 156,
    daysAgo: 1,
    stock: 12
  },
  {
    id: 6,
    name: "Jujutsu Kaisen Yuji Itadori Jacket",
    price: "Rp 380.000",
    originalPrice: "Rp 450.000",
    image: "/placeholder-yuji.jpg",
    series: "Jujutsu Kaisen",
    badge: "New",
    badgeColor: "blue",
    rating: 4.6,
    reviews: 94,
    daysAgo: 4,
    stock: 20
  },
  {
    id: 7,
    name: "Attack on Titan Final Season Levi Figure",
    price: "Rp 1.200.000",
    originalPrice: "Rp 1.400.000",
    image: "/placeholder-levi.jpg",
    series: "Attack on Titan",
    badge: "Limited",
    badgeColor: "yellow",
    rating: 4.9,
    reviews: 78,
    daysAgo: 2,
    stock: 5
  },
  {
    id: 8,
    name: "My Hero Academia UA Uniform Hoodie",
    price: "Rp 350.000",
    originalPrice: "Rp 420.000",
    image: "/placeholder-mha.jpg",
    series: "My Hero Academia",
    badge: "New",
    badgeColor: "purple",
    rating: 4.7,
    reviews: 112,
    daysAgo: 6,
    stock: 18
  }
];

function NewArrivalsGrid() {
    const [wishlist, setWishlist] = useState<number[]>([]);
  
    const toggleWishlist = (productId: number) => {
      setWishlist(prev => 
        prev.includes(productId) 
          ? prev.filter(id => id !== productId)
          : [...prev, productId]
      );
    };
  
    return (
      <div className="w-full space-y-8">
        {/* Header Section */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-2 bg-yellow-100 dark:bg-yellow-900 text-yellow-800 dark:text-yellow-200 px-4 py-2 rounded-full text-sm font-medium">
            <Clock size={16} />
            Fresh from Japan - Just Arrived!
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white font-outfit">
            ✨ New Arrivals
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Be the first to get the latest anime merchandise directly from Japan. Limited stock available!
          </p>
        </div>
  
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
          <div className="bg-blue-50 dark:bg-blue-900/20 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-blue-600 dark:text-blue-400">8</div>
            <div className="text-sm text-blue-600 dark:text-blue-400">New Items</div>
          </div>
          <div className="bg-green-50 dark:bg-green-900/20 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-green-600 dark:text-green-400">4</div>
            <div className="text-sm text-green-600 dark:text-green-400">Just Released</div>
          </div>
          <div className="bg-purple-50 dark:bg-purple-900/20 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">2</div>
            <div className="text-sm text-purple-600 dark:text-purple-400">Limited Edition</div>
          </div>
          <div className="bg-orange-50 dark:bg-orange-900/20 p-4 rounded-lg text-center">
            <div className="text-2xl font-bold text-orange-600 dark:text-orange-400">24h</div>
            <div className="text-sm text-orange-600 dark:text-orange-400">Fast Shipping</div>
          </div>
        </div>
  
        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {newProducts.map((product) => (
            <Card 
              key={product.id}
              className="group hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 overflow-hidden w-full"
            >
              {/* Product Image */}
              <div className="relative overflow-hidden rounded-lg bg-gray-100 dark:bg-gray-800 aspect-square">
                <div className="w-full h-full flex items-center justify-center text-4xl">
                  🎴
                </div>
                
                {/* Badge */}
                <div className="absolute top-3 left-3">
                  <Badge color={product.badgeColor as any} className="text-xs font-semibold">
                    {product.badge}
                  </Badge>
                </div>
  
                {/* Days Ago Badge */}
                <div className="absolute top-3 right-3">
                  <Badge color="gray" className="text-xs font-semibold flex items-center gap-2">
                    <Clock size={10} />
                    {product.daysAgo}d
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
  
                {/* Add to Cart Overlay */}
                <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button 
                    color="purple" 
                    size="sm" 
                    className="w-full flex items-center justify-center gap-2 font-semibold"
                  >
                    <ShoppingCart size={16} />
                    Add to Cart
                  </Button>
                </div>
              </div>
  
              {/* Product Info */}
              <div className="space-y-3">
                {/* Series */}
                <div className="text-xs font-medium text-purple-600 dark:text-purple-400 uppercase tracking-wide">
                  {product.series}
                </div>
  
                {/* Product Name */}
                <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2 leading-tight h-12">
                  {product.name}
                </h3>
  
                {/* Rating */}
                <div className="flex items-center gap-2 text-sm">
                  <div className="flex items-center gap-1">
                    <Star size={14} className="text-yellow-400 fill-current" />
                    <span className="font-medium">{product.rating}</span>
                  </div>
                  <span className="text-gray-500 dark:text-gray-400">
                    ({product.reviews} reviews)
                  </span>
                </div>
  
                {/* Price */}
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-gray-900 dark:text-white">
                    {product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                      {product.originalPrice}
                    </span>
                  )}
                </div>
  
                {/* Stock */}
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  {product.stock > 0 ? `${product.stock} left in stock` : "Out of stock"}
                </div>
              </div>
            </Card>
          ))}
        </div>
  
        {/* Newsletter Section */}
        <div className="bg-gradient-to-r from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold font-outfit mb-2">Never Miss New Arrivals!</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Get notified when new anime merchandise arrives from Japan
          </p>
          <div className="flex flex-col sm:flex-row gap-2 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            <Button color="purple" className="whitespace-nowrap">
              Notify Me
            </Button>
          </div>
        </div>
      </div>
    );
  }
  
  export default function NewArrivalsPage() {
    const Layout = useActiveLayout();
    
    return renderTemplate({
      layout: Layout,
      slots: {
        [REGIONS.header]: (
          <div className="bg-gradient-to-r from-green-500 to-blue-500 text-white py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
              <h1 className="text-3xl md:text-4xl font-bold font-outfit mb-2">New Arrivals</h1>
              <p className="text-green-100 text-lg">Fresh from Japan - Latest anime merchandise just arrived!</p>
            </div>
          </div>
        ),
        [REGIONS.main]: <NewArrivalsGrid />,
      },
    });
  }