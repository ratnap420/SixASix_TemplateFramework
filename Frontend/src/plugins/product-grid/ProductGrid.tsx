"use client";
import { Card, Badge, Button } from "flowbite-react";
import { Star, Heart, ShoppingCart } from "lucide-react";
import { useState, useEffect, useCallback } from "react";
import { useRouter } from "next/navigation";
import { apiGet, apiPost } from "@/lib/api"; // 👈 pakai helper ke Express

interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image?: string;
  series: string;
  category: string;
  stock: number;
  badge?: string;
  badgeColor?: string;
  rating: number;
  reviewCount: number;
  features: string;
}

const categories = [
  { id: "all", name: "All Products", count: 56 },
  { id: "Figures", name: "Figures", count: 23 },
  { id: "Apparel", name: "Apparel", count: 18 },
  { id: "Manga", name: "Manga", count: 12 },
  { id: "Accessories", name: "Accessories", count: 15 },
];

export default function ProductGrid() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);

      const path =
        activeCategory === "all"
          ? "/products"
          : `/products?category=${activeCategory}`;

      const data = await apiGet<Product[]>(path);
      setProducts(data || []);
    } catch (error) {
      console.error("Failed to fetch products:", error);
    } finally {
      setLoading(false);
    }
  }, [activeCategory]);  // 👈 dependency-nya cuma activeCategory

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);


  const toggleWishlist = (productId: string) => {
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const addToCart = async (productId: string) => {
    try {
      // 🔁 POST ke backend Express /cart
      await apiPost("/cart", {
        productId,
        quantity: 1,
      });

      alert("Product added to cart!");
      // kalau nanti mau sinkron navbar, bisa trigger context di sini
    } catch (error) {
      console.error("Error adding to cart:", error);
      alert("Error adding to cart. Please try again.");
    }
  };

  const getBadgeColor = (color?: string) => {
    const colorMap: Record<string, string> = {
      purple: "purple",
      green: "success",
      red: "failure",
      blue: "info",
      yellow: "warning",
      pink: "pink",
    };

    return colorMap[color || "purple"] ?? "purple";
  };

  if (loading) {
    return (
      <div className="space-y-8">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white font-outfit">
            🎌 Featured Collection
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Loading products...
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, index) => (
            <Card key={index} className="animate-pulse">
              <div className="h-48 bg-gray-200 dark:bg-gray-700 rounded-lg mb-4"></div>
              <div className="space-y-3">
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
                <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
                <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-1/3"></div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="text-center space-y-4">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white font-outfit">
          🎌 Featured Collection
        </h2>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Discover the latest and most popular anime merchandise from your
          favorite series
        </p>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 justify-center">
        {categories.map((category) => (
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
            <span className="ml-2 text-xs opacity-75">
              ({category.count})
            </span>
          </button>
        ))}
      </div>

      {/* Results Count */}
      <div className="text-center">
        <p className="text-gray-600 dark:text-gray-400">
          Showing {products.length} products
          {activeCategory !== "all" &&
            ` in ${
              categories.find((c) => c.id === activeCategory)?.name
            }`}
        </p>
      </div>

      {/* Product Grid */}
      {products.length === 0 ? (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">😔</div>
          <h3 className="text-xl font-semibold mb-2">No products found</h3>
          <p className="text-gray-600 dark:text-gray-400">
            Try selecting a different category or check back later for new
            arrivals.
          </p>
        </div>
      ) : (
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
                {product.badge && (
                  <div className="absolute top-3 left-3">
                    <Badge
                      color={getBadgeColor(product.badgeColor)}
                      className="text-xs font-semibold"
                    >
                      {product.badge}
                    </Badge>
                  </div>
                )}

                {/* Wishlist Button */}
                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`absolute top-3 right-3 p-2 rounded-full transition-all ${
                    wishlist.includes(product.id)
                      ? "bg-red-500 text-white"
                      : "bg-white/90 dark:bg-gray-800/90 text-gray-600 hover:bg-red-500 hover:text-white"
                  }`}
                >
                  <Heart
                    size={16}
                    fill={wishlist.includes(product.id) ? "currentColor" : "none"}
                  />
                </button>

                {/* Add to Cart Overlay */}
                <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    onClick={() => addToCart(product.id)}
                    color="purple"
                    size="sm"
                    className="w-full flex items-center justify-center gap-2 font-semibold"
                    disabled={product.stock === 0}
                  >
                    <ShoppingCart size={16} />
                    {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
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

                {/* Description */}
                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                  {product.description}
                </p>

                {/* Features */}
                {product.features && (
                  <div className="flex flex-wrap gap-1">
                    {product.features
                      .split(",")
                      .slice(0, 2)
                      .map((feature, index) => (
                        <span
                          key={index}
                          className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded"
                        >
                          {feature.trim()}
                        </span>
                      ))}
                    {product.features.split(",").length > 2 && (
                      <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 px-2 py-1 rounded">
                        +{product.features.split(",").length - 2} more
                      </span>
                    )}
                  </div>
                )}

                {/* Rating */}
                <div className="flex items-center gap-2 text-sm">
                  <div className="flex items-center gap-1">
                    <Star
                      size={14}
                      className="text-yellow-400 fill-current"
                    />
                    <span className="font-medium">{product.rating}</span>
                  </div>
                  <span className="text-gray-500 dark:text-gray-400">
                    ({product.reviewCount} reviews)
                  </span>
                </div>

                {/* Price */}
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold text-gray-900 dark:text-white">
                    Rp {product.price.toLocaleString()}
                  </span>
                  {product.originalPrice &&
                    product.originalPrice > product.price && (
                      <span className="text-sm text-gray-500 dark:text-gray-400 line-through">
                        Rp {product.originalPrice.toLocaleString()}
                      </span>
                    )}
                </div>

                {/* Stock */}
                <div
                  className={`text-xs ${
                    product.stock > 10
                      ? "text-green-600"
                      : product.stock > 0
                      ? "text-yellow-600"
                      : "text-red-600"
                  }`}
                >
                  {product.stock > 10
                    ? `${product.stock} in stock`
                    : product.stock > 0
                    ? `Only ${product.stock} left!`
                    : "Out of stock"}
                </div>

                {/* Add to Cart Button (Visible on mobile) */}
                <Button
                  onClick={() => addToCart(product.id)}
                  color="purple"
                  size="sm"
                  className="w-full flex items-center justify-center gap-2 font-semibold md:hidden mt-2"
                  disabled={product.stock === 0}
                >
                  <ShoppingCart size={16} />
                  {product.stock === 0 ? "Out of Stock" : "Add to Cart"}
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Load More Button */}
      {products.length > 0 && (
        <div className="text-center">
          <Button color="light" size="lg" className="font-semibold">
            View All Products
          </Button>
        </div>
      )}
    </div>
  );
}
