"use client";
import type { ReactNode } from "react";
import { REGIONS } from "./regions";
import Navbar from "../partials/Navbar";
import Footer from "../partials/Footer";
import { usePathname } from 'next/navigation';

export default function AppLayout({ slots = {} }: { slots?: Record<string, ReactNode> }) {
  const pathname = usePathname();
  
  // Daftar halaman yang TIDAK butuh sidebar
  const noSidebarPages = ['/new-arrivals', '/pre-order', '/about', '/cart', '/search', '/checkout', '/admin', '/orders'];
  const hasSidebar = !noSidebarPages.some(path => pathname.startsWith(path));

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 transition-colors duration-300">
      {/* HEADER */}
      <Navbar />
      {slots[REGIONS.header]}

      {/* BODY */}
      <div className="flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {hasSidebar ? (
            // Layout dengan sidebar
            <div className="flex flex-col lg:flex-row gap-8">
              {/* Sidebar */}
              <aside className="lg:w-64 flex-shrink-0">
                {slots[REGIONS.sidebar]}
              </aside>
              
              {/* Main Content */}
              <main className="flex-1 min-w-0">
                <div className="space-y-8">
                  {slots[REGIONS.main]}
                </div>
              </main>
            </div>
          ) : (
            // Layout tanpa sidebar (full width)
            <main className="w-full">
              <div className="space-y-8">
                {slots[REGIONS.main]}
              </div>
            </main>
          )}
        </div>
      </div>

      {/* FOOTER */}
      {slots[REGIONS.footer]}
      <Footer />
    </div>
  );
}