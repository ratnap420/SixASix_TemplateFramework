"use client";
import { renderTemplate } from "@/core/template/render";
import { useActiveLayout } from "@/core/theme/ThemeProvider";
import { REGIONS } from "@/themes/default/layout/regions";
import { Card } from "flowbite-react";
import { Users, Award, Truck, Shield } from "lucide-react";

export default function AboutPage() {
  const Layout = useActiveLayout();
  
  return renderTemplate({
    layout: Layout,
    slots: {
      [REGIONS.header]: (
        <div className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-12">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-4xl md:text-5xl font-bold font-outfit mb-4">About AnimeMerch</h1>
            <p className="text-indigo-100 text-xl max-w-2xl mx-auto">
              Your trusted partner for authentic anime merchandise from Japan
            </p>
          </div>
        </div>
      ),
      [REGIONS.main]: (
        <div className="space-y-12">
          {/* Mission Section */}
          <section className="text-center max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold font-outfit mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
              At AnimeMerch, we're passionate about bringing the magic of Japanese anime culture to fans worldwide. 
              We carefully curate the finest merchandise from popular series, ensuring authenticity and quality in every product.
            </p>
          </section>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center p-6">
              <div className="bg-blue-100 dark:bg-blue-900 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Award className="text-blue-600 dark:text-blue-400" size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2">Authentic Products</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                100% official merchandise from licensed manufacturers
              </p>
            </Card>

            <Card className="text-center p-6">
              <div className="bg-green-100 dark:bg-green-900 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Truck className="text-green-600 dark:text-green-400" size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2">Fast Shipping</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Worldwide shipping with careful packaging
              </p>
            </Card>

            <Card className="text-center p-6">
              <div className="bg-purple-100 dark:bg-purple-900 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-purple-600 dark:text-purple-400" size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2">Secure Payment</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Bank-level security for all transactions
              </p>
            </Card>

            <Card className="text-center p-6">
              <div className="bg-pink-100 dark:bg-pink-900 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4">
                <Users className="text-pink-600 dark:text-pink-400" size={24} />
              </div>
              <h3 className="font-bold text-lg mb-2">Community Focus</h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                Supporting anime culture and fan communities
              </p>
            </Card>
          </div>

          {/* Partners Section */}
          <section className="text-center">
            <h2 className="text-3xl font-bold font-outfit mb-8">Official Partners</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
              {["Good Smile Company", "Kotobukiya", "Bandai", "Aniplex"].map((partner) => (
                <div key={partner} className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
                  <div className="text-2xl mb-2">🏢</div>
                  <h3 className="font-semibold text-gray-900 dark:text-white">{partner}</h3>
                </div>
              ))}
            </div>
          </section>
        </div>
      ),
    },
  });
}