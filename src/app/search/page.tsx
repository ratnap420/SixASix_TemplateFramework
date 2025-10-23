"use client";
import { renderTemplate } from "@/core/template/render";
import { useActiveLayout } from "@/core/theme/ThemeProvider";
import { REGIONS } from "@/themes/default/layout/regions";
import { useSearchParams } from 'next/navigation';

export default function SearchPage() {
  const Layout = useActiveLayout();
  const searchParams = useSearchParams();
  const query = searchParams.get('q') || '';

  return renderTemplate({
    layout: Layout,
    slots: {
      [REGIONS.header]: (
        <div className="bg-gradient-to-r from-orange-500 to-red-500 text-white py-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h1 className="text-3xl md:text-4xl font-bold font-outfit mb-2">
              Search Results for "{query}"
            </h1>
            <p className="text-orange-100 text-lg">Found 15 products matching your search</p>
          </div>
        </div>
      ),
      [REGIONS.main]: (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🔍</div>
          <h2 className="text-2xl font-bold mb-4">Search Feature Coming Soon</h2>
          <p className="text-gray-600 dark:text-gray-400">
            We're working on implementing advanced search functionality. For now, please use the category filters.
          </p>
        </div>
      ),
    },
  });
}