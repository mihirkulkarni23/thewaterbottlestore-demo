import Link from "next/link";
import { Facebook, Instagram, Twitter, Mail, Phone, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Newsletter */}
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-12">
          <div className="max-w-2xl mx-auto text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              Get 10% Off Your First Order
            </h3>
            <p className="text-gray-400 mb-6">
              Subscribe to our newsletter for exclusive deals, new arrivals, and hydration tips.
            </p>
            <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg bg-gray-800 border border-gray-700 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <Button className="px-6">Subscribe</Button>
            </form>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
                <span className="text-2xl">💧</span>
              </div>
              <span className="font-bold text-xl text-white">
                TheWaterBottleStore
              </span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Family-owned since 2010. Your trusted source for premium BPA-free water bottles.
            </p>
            <div className="flex gap-4">
              <a href="#" className="hover:text-primary transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-semibold text-white mb-4">Shop</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/collections/all" className="hover:text-primary transition-colors">All Bottles</Link></li>
              <li><Link href="/collections/glass-bottles" className="hover:text-primary transition-colors">Glass Bottles</Link></li>
              <li><Link href="/collections/stainless-steel" className="hover:text-primary transition-colors">Stainless Steel</Link></li>
              <li><Link href="/collections/insulated" className="hover:text-primary transition-colors">Insulated</Link></li>
              <li><Link href="/collections/kids" className="hover:text-primary transition-colors">Kids</Link></li>
              <li><Link href="/collections/sale" className="hover:text-primary transition-colors">Sale</Link></li>
            </ul>
          </div>

          {/* Brands */}
          <div>
            <h4 className="font-semibold text-white mb-4">Brands</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/brands/nalgene" className="hover:text-primary transition-colors">Nalgene</Link></li>
              <li><Link href="/brands/ecovessel" className="hover:text-primary transition-colors">EcoVessel</Link></li>
              <li><Link href="/brands/bkr" className="hover:text-primary transition-colors">bkr</Link></li>
              <li><Link href="/brands/kor" className="hover:text-primary transition-colors">KOR</Link></li>
              <li><Link href="/brands/all" className="hover:text-primary transition-colors">All Brands</Link></li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h4 className="font-semibold text-white mb-4">Help</h4>
            <ul className="space-y-2 text-sm">
              <li><Link href="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><Link href="/shipping" className="hover:text-primary transition-colors">Shipping Info</Link></li>
              <li><Link href="/returns" className="hover:text-primary transition-colors">Returns & Exchanges</Link></li>
              <li><Link href="/faq" className="hover:text-primary transition-colors">FAQ</Link></li>
              <li><Link href="/track-order" className="hover:text-primary transition-colors">Track Order</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                <span>1-888-474-9898</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                <span>support@thewaterbottlestore.com</span>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-primary mt-1" />
                <span>Charlotte, NC</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-gray-400">
              &copy; 2026 TheWaterBottleStore. All rights reserved.
            </p>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-primary transition-colors">Terms of Service</Link>
            </div>
            {/* Trust Badges */}
            <div className="flex items-center gap-4">
              <div className="text-xs text-gray-500 flex items-center gap-2">
                <span>🔒</span> Secure Checkout
              </div>
              <div className="text-xs text-gray-500 flex items-center gap-2">
                <span>✅</span> BBB Listed
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
