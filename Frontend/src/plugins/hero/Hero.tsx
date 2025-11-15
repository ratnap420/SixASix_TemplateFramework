"use client";
import { Button } from "flowbite-react";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <div className="relative bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-800 dark:to-purple-900 rounded-2xl p-8 md:p-12 mb-8 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-64 h-64 bg-purple-300 rounded-full -translate-y-32 translate-x-32"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-pink-300 rounded-full translate-y-24 -translate-x-24"></div>
      </div>
      
      <div className="relative flex flex-col md:flex-row items-center justify-between">
        <div className="flex-1 text-center md:text-left mb-8 md:mb-0">
          <div className="inline-flex items-center gap-2 bg-white dark:bg-gray-700 px-4 py-2 rounded-full text-sm font-medium text-purple-600 dark:text-purple-400 mb-6 shadow-sm">
            <Sparkles size={16} />
            New Collection 2024
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold mb-6 font-outfit">
            Discover Your
            <span className="block bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              Anime Style
            </span>
          </h1>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl leading-relaxed">
            Jelajahi koleksi merchandise anime dan Jepang terbaru. Dari figure premium hingga apparel eksklusif, 
            temukan gaya anime-mu di sini!
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
            <Button 
              color="purple" 
              size="lg" 
              className="flex items-center gap-2 font-semibold px-2 py-3"
            >
              🛍️ Shop Now
              <ArrowRight size={18} />
            </Button>
            <Button 
              outline 
              color="gray" 
              size="lg"
              className="flex items-center gap-2 font-semibold px-8 py-3 border-2"
            >
              📚 Browse Collection
            </Button>
          </div>
          
          <div className="flex items-center gap-6 mt-8 text-sm text-gray-500 dark:text-gray-400 justify-center md:justify-start">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              Free Shipping
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
              Official Partner
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              Secure Payment
            </div>
          </div>
        </div>
        
        <div className="flex-1 flex justify-center">
          <div className="relative">
            <div className="w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-purple-400 to-pink-400 rounded-2xl rotate-6 opacity-20"></div>
            <div className="absolute top-0 left-0 w-64 h-64 md:w-80 md:h-80 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl -rotate-3 shadow-2xl flex items-center justify-center">
              <span className="text-8xl">🎴</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}