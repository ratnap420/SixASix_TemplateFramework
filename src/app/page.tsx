"use client";
import { renderTemplate } from "@/core/template/render";
import { useActiveLayout } from "@/core/theme/ThemeProvider";
import { REGIONS } from "@/themes/default/layout/regions";
import Hero from "@/plugins/hero/Hero";
import ProductGrid from "@/plugins/product-grid/ProductGrid";

export default function HomePage() {
  const Layout = useActiveLayout();
  
  return renderTemplate({
    layout: Layout,
    slots: {
      [REGIONS.header]: (
        <div className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-sm font-medium">
              🎉 Gratis Ongkir untuk pembelian pertama! Gunakan kode: <strong>WELCOME2024</strong>
            </p>
          </div>
        </div>
      ),
      [REGIONS.sidebar]: (
        <div className="space-y-6">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="font-bold text-lg mb-4 font-outfit">Quick Links</h3>
            <div className="space-y-3">
              {[
                { icon: "✨", name: "New Arrivals", href: "/new-arrivals" },
                { icon: "📦", name: "Pre-order", href: "/pre-order" },
                { icon: "🔥", name: "Best Sellers", href: "/products?filter=bestsellers" },
                { icon: "💝", name: "Limited Edition", href: "/products?filter=limited" },
                { icon: "🚚", name: "Free Shipping", href: "/products?filter=free-shipping" }
              ].map((link, index) => (
                <a
                  key={index}
                  href={link.href}
                  className="flex items-center gap-3 p-3 hover:bg-gray-50 dark:hover:bg-gray-700 rounded-lg cursor-pointer transition-colors group"
                >
                  <span className="text-lg group-hover:scale-110 transition-transform">{link.icon}</span>
                  <span className="font-medium">{link.name}</span>
                </a>
              ))}
            </div>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
            <h3 className="font-bold text-lg mb-4 font-outfit">Popular Series</h3>
            <div className="flex flex-wrap gap-2">
              {["Jujutsu Kaisen", "Demon Slayer", "One Piece", "Naruto", "Attack on Titan", "Chainsaw Man"].map((series) => (
                <span
                  key={series}
                  className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm hover:bg-purple-100 dark:hover:bg-purple-900 hover:text-purple-700 dark:hover:text-purple-300 transition-colors cursor-pointer"
                >
                  {series}
                </span>
              ))}
            </div>
          </div>
        </div>
      ),
      [REGIONS.main]: (
        <div className="space-y-12">
          <Hero />
          <ProductGrid />
          
          {/* Features Section */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 p-6 rounded-xl border border-blue-200 dark:border-blue-800">
              <div className="text-3xl mb-4">🚚</div>
              <h3 className="font-bold text-lg mb-2">Free Shipping</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Free shipping on orders over Rp 500.000
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 p-6 rounded-xl border border-green-200 dark:border-green-800">
              <div className="text-3xl mb-4">🔒</div>
              <h3 className="font-bold text-lg mb-2">Secure Payment</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                100% secure payment with encryption
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 p-6 rounded-xl border border-purple-200 dark:border-purple-800">
              <div className="text-3xl mb-4">⭐</div>
              <h3 className="font-bold text-lg mb-2">Official Partner</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Official partner of major anime brands
              </p>
            </div>
          </div>
        </div>
      ),
      [REGIONS.footer]: (
        <div className="bg-gray-50 dark:bg-gray-800 py-4 border-t border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <p className="text-xs text-gray-600 dark:text-gray-400">
              Partner resmi: Good Smile Company • Kotobukiya • Bandai • Aniplex
            </p>
          </div>
        </div>
      ),
    },
  });
}