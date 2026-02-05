"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const categories = [
  {
    name: "Glass Bottles",
    slug: "glass-bottles",
    description: "Pure, clean taste",
    icon: "🍶",
    color: "from-blue-50 to-cyan-50",
    count: 45,
  },
  {
    name: "Stainless Steel",
    slug: "stainless-steel",
    description: "Durable & stylish",
    icon: "🥤",
    color: "from-gray-50 to-slate-100",
    count: 62,
  },
  {
    name: "Insulated",
    slug: "insulated",
    description: "Hot or cold for hours",
    icon: "❄️",
    color: "from-sky-50 to-blue-50",
    count: 38,
  },
  {
    name: "Kids Bottles",
    slug: "kids",
    description: "Safe & spill-proof",
    icon: "🧒",
    color: "from-pink-50 to-purple-50",
    count: 24,
  },
  {
    name: "Infuser Bottles",
    slug: "infuser",
    description: "Flavor your water",
    icon: "🍋",
    color: "from-yellow-50 to-orange-50",
    count: 18,
  },
  {
    name: "Accessories",
    slug: "accessories",
    description: "Caps, brushes & more",
    icon: "🧢",
    color: "from-green-50 to-emerald-50",
    count: 35,
  },
];

export function CategoriesGrid() {
  return (
    <section className="py-16 lg:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Shop by Category
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find the perfect bottle for every occasion — from workout to office to outdoor adventures.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link
                href={`/collections/${category.slug}`}
                className={`group block p-6 rounded-2xl bg-gradient-to-br ${category.color} hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}
              >
                <div className="text-5xl mb-4">{category.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-1">
                  {category.name}
                </h3>
                <p className="text-sm text-gray-500 mb-3">
                  {category.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-400">{category.count} items</span>
                  <ArrowRight className="w-4 h-4 text-primary opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
