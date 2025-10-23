"use client";
import { renderTemplate } from "@/core/template/render";
import { useActiveLayout } from "@/core/theme/ThemeProvider";
import { REGIONS } from "@/themes/default/layout/regions";
import ProductGrid from "@/plugins/product-grid/ProductGrid";

export default function ProductsPage() {
  const Layout = useActiveLayout();
  
  return renderTemplate({
    layout: Layout,
    slots: {
      [REGIONS.header]: (
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl md:text-4xl font-bold font-outfit mb-2">All Products</h1>
            <p className="text-blue-100 text-lg">Discover our complete collection of anime merchandise</p>
          </div>
        </div>
      ),
      [REGIONS.sidebar]: (
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="font-bold text-lg mb-4 font-outfit">Categories</h3>
            <div className="space-y-3">
              {[
                { icon: "🎌", name: "Figures", count: 23 },
                { icon: "👕", name: "Apparel", count: 18 },
                { icon: "📚", name: "Manga", count: 12 },
                { icon: "🎵", name: "Accessories", count: 15 },
                { icon: "📦", name: "Pre-order", count: 8 }
              ].map((category, index) => (
                <div key={index} className="flex items-center justify-between p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg cursor-pointer transition-colors">
                  <div className="flex items-center gap-3">
                    <span className="text-lg">{category.icon}</span>
                    <span className="font-medium">{category.name}</span>
                  </div>
                  <span className="bg-gray-100 dark:bg-gray-600 text-gray-600 dark:text-gray-300 text-xs px-2 py-1 rounded-full">
                    {category.count}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="font-bold text-lg mb-4 font-outfit">Price Range</h3>
            <div className="space-y-3">
              {[
                "Under Rp 100.000",
                "Rp 100.000 - 500.000", 
                "Rp 500.000 - 1.000.000",
                "Over Rp 1.000.000"
              ].map((range, index) => (
                <label key={index} className="flex items-center gap-3 p-2 hover:bg-gray-50 dark:hover:bg-gray-700 rounded cursor-pointer">
                  <input type="checkbox" className="rounded text-purple-600 focus:ring-purple-500" />
                  <span className="text-sm">{range}</span>
                </label>
              ))}
            </div>
          </div>
        </div>
      ),
      [REGIONS.main]: <ProductGrid />,
    },
  });
}