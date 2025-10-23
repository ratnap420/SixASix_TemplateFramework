"use client";
import { BsDiscord, BsTwitter, BsInstagram, BsYoutube } from "react-icons/bs";

export default function AppFooter() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700">
      <div className="w-full max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <span className="text-2xl">🎌</span>
              <span className="self-center whitespace-nowrap text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent font-outfit">
                AnimeMerch
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
              Your trusted destination for premium anime and Japanese merchandise. 
              Bringing you the latest figures, apparel, and collectibles from your favorite series.
            </p>
            <div className="flex space-x-4 text-gray-600 dark:text-gray-400">
              <a href="#" className="hover:text-purple-600 dark:hover:text-purple-400 transition-colors p-2 bg-white dark:bg-gray-700 rounded-lg shadow-sm">
                <BsInstagram size={18} />
              </a>
              <a href="#" className="hover:text-blue-400 transition-colors p-2 bg-white dark:bg-gray-700 rounded-lg shadow-sm">
                <BsTwitter size={18} />
              </a>
              <a href="#" className="hover:text-indigo-600 transition-colors p-2 bg-white dark:bg-gray-700 rounded-lg shadow-sm">
                <BsDiscord size={18} />
              </a>
              <a href="#" className="hover:text-red-500 transition-colors p-2 bg-white dark:bg-gray-700 rounded-lg shadow-sm">
                <BsYoutube size={18} />
              </a>
            </div>
          </div>

          {/* Products */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 font-outfit">
              Products
            </h3>
            <div className="space-y-3">
              {[
                { icon: "🎌", text: "Figure & Nendoroid" },
                { icon: "👕", text: "Apparel & Cosplay" },
                { icon: "📚", text: "Manga & Light Novel" },
                { icon: "🎵", text: "Merch Aksesoris" },
                { icon: "📦", text: "Pre-order Items" }
              ].map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 flex items-center gap-2 transition-colors group"
                >
                  <span className="group-hover:scale-110 transition-transform">{item.icon}</span> 
                  {item.text}
                </a>
              ))}
            </div>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 font-outfit">
              Support
            </h3>
            <div className="space-y-3">
              {[
                { icon: "📦", text: "Cara Order" },
                { icon: "🚚", text: "Status Pengiriman" },
                { icon: "↩️", text: "Kebijakan Return" },
                { icon: "❓", text: "FAQ" },
                { icon: "📞", text: "Contact Us" }
              ].map((item, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-sm text-gray-600 dark:text-gray-400 hover:text-purple-600 dark:hover:text-purple-400 flex items-center gap-2 transition-colors group"
                >
                  <span className="group-hover:scale-110 transition-transform">{item.icon}</span> 
                  {item.text}
                </a>
              ))}
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 font-outfit">
              Newsletter
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
              Dapatkan update terbaru tentang produk dan promo eksklusif!
            </p>
            <div className="space-y-3">
              <input
                type="email"
                placeholder="Your email address"
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              <button className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg text-sm font-semibold transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        <div className="w-full mt-12 pt-8 border-t border-gray-200 dark:border-gray-700 text-center">
          <p className="text-sm text-gray-600 dark:text-gray-400">
            © {new Date().getFullYear()} AnimeMerch™. All rights reserved. | 
            <a href="#" className="hover:text-purple-600 dark:hover:text-purple-400 ml-2">Privacy Policy</a> • 
            <a href="#" className="hover:text-purple-600 dark:hover:text-purple-400 ml-2">Terms of Service</a>
          </p>
        </div>
      </div>
    </footer>
  );
}