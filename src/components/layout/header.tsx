"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ShoppingBag, User, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const categories = [
  { name: "Glass Bottles", slug: "glass-bottles", icon: "🍶" },
  { name: "Stainless Steel", slug: "stainless-steel", icon: "🥤" },
  { name: "Insulated", slug: "insulated", icon: "❄️" },
  { name: "Kids", slug: "kids", icon: "🧒" },
  { name: "Accessories", slug: "accessories", icon: "🧢" },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [cartCount] = useState(2);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-primary text-white text-center py-2.5 text-sm font-medium">
        🚚 Free Shipping on Orders $50+ | 🔄 30-Day Easy Returns | 🏆 15+ Years Trusted
      </div>

      <header className="sticky top-0 z-50 bg-white border-b shadow-sm">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between h-16 lg:h-20">
            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 -ml-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-2xl">💧</span>
              </div>
              <div className="hidden sm:block">
                <span className="font-bold text-xl text-primary">
                  TheWaterBottleStore
                </span>
                <span className="block text-xs text-gray-500">
                  Premium BPA-Free Bottles Since 2010
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/collections/${cat.slug}`}
                  className="flex items-center gap-1.5 text-sm font-medium text-gray-700 hover:text-primary transition-colors"
                >
                  <span>{cat.icon}</span>
                  {cat.name}
                </Link>
              ))}
              <Link
                href="/collections/sale"
                className="text-sm font-semibold text-red-600 hover:text-red-700"
              >
                Sale 🔥
              </Link>
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button className="hidden sm:flex p-2 hover:bg-gray-100 rounded-full transition-colors">
                <User className="w-5 h-5" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t bg-white animate-in slide-in-from-top">
            <nav className="container mx-auto px-4 py-4 space-y-1">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/collections/${cat.slug}`}
                  className="flex items-center gap-3 py-3 text-lg font-medium border-b"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <span className="text-2xl">{cat.icon}</span>
                  {cat.name}
                </Link>
              ))}
              <Link
                href="/collections/sale"
                className="flex items-center gap-3 py-3 text-lg font-semibold text-red-600"
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="text-2xl">🔥</span>
                Sale
              </Link>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
