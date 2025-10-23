"use client";
import { Card, Badge, Button } from "flowbite-react";
import { Star, Heart, ShoppingCart } from "lucide-react";
import { useState } from "react";

const products = [
  {
    id: 1,
    name: "Nendoroid Gojo Satoru - Jujutsu Kaisen",
    price: "Rp 750.000",
    originalPrice: "Rp 899.000",
    image: "/placeholder-gojo.jpg",
    series: "Jujutsu Kaisen",
    badge: "Pre-order",
    badgeColor: "purple",
    rating: 4.9,
    reviews: 128,
    stock: 15
  },
  {
    id: 2,
    name: "Zoro Figure - Wano Arc Edition",
    price: "Rp 1.200.000",
    originalPrice: "Rp 1.499.000",
    image: "/placeholder-zoro.jpg",
    series: "One Piece",
    badge: "New",
    badgeColor: "green",
    rating: 4.8,
    reviews: 89,
    stock: 8
  },
  {
    id: 3,
    name: "Nezuko Kamado Hoodie - Demon Slayer",
    price: "Rp 350.000",
    originalPrice: "Rp 450.000",
    image: "/placeholder-nezuko.jpg",
    series: "Demon Slayer",
    badge: "Sale",
    badgeColor: "red",
    rating: 4.7,
    reviews: 256,
    stock: 25
  },
  {
    id: 4,
    name: "Attack on Titan Manga Complete Set",
    price: "Rp 980.000",
    originalPrice: "Rp 1.200.000",
    image: "/placeholder-aot.jpg",
    series: "Shingeki no Kyojin",
    badge: "Bundle",
    badgeColor: "blue",
    rating: 4.9,
    reviews: 167,
    stock: 12
  },
  {
    id: 5,
    name: "Mikasa Ackerman Figurine",
    price: "Rp 650.000",
    originalPrice: "Rp 799.000",
    image: "/placeholder-mikasa.jpg",
    series: "Attack on Titan",
    badge: "Limited",
    badgeColor: "yellow",
    rating: 4.6,
    reviews: 94,
    stock: 5
  },
  {
    id: 6,
    name: "Naruto Uzumaki Jacket - Akatsuki",
    price: "Rp 420.000",
    originalPrice: "Rp 520.000",
    image: "/placeholder-naruto.jpg",
    series: "Naruto",
    badge: "Hot",
    badgeColor: "pink",
    rating: 4.5,
    reviews: 312,
    stock: 30
  }
];

const categories = [
  { id: "all", name: "All Products", count: 56 },
  { id: "figures", name: "Figures", count: 23 },
  { id: "apparel", name: "Apparel", count: 18 },
  { id: "manga", name: "Manga", count: 12 },
  { id: "accessories", name: "Accessories", count: 15 }
];

export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [wishlist, setWishlist] = useState<number[]>([]);

  const toggleWishlist = (productId: number) => {
    setWishlist(prev => 
      prev.includes(productId) 
        ? prev.filter(id => id !== productId)
        : [...prev, productId]
    );
  };

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white font-outfit">
          🎌 Featured Collection
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Discover the latest and most popular anime merchandise from your favorite series
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              activeCategory === category.id
                ? "bg-purple-600 text-white shadow-lg"
                : "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700"
            }`}
          >
            {category.name}
            <span className="ml-2 text-xs opacity-75">({category.count})</span>
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <Card 
            key={product.id}
            className="group hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 overflow-hidden"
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

              {/* Wishlist Button */}
              <button
                onClick={() => toggleWishlist(product.id)}
                className={`absolute top-3 right-3 p-2 rounded-full transition-all ${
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
              <h3 className="font-semibold text-gray-900 dark:text-white line-clamp-2 leading-tight">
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

      {/* Load More Button */}
      <div className="text-center">
        <Button color="light" size="lg" className="font-semibold px-4">
          View All Products
        </Button>
      </div>
    </div>
  );
}