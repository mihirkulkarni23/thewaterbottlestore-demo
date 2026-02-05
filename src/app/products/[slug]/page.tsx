"use client";

import { useState } from "react";
import { Header } from "@/components/layout/header";
import { Footer } from "@/components/layout/footer";
import { ProductCard } from "@/components/product/product-card";
import { products } from "@/data/mock-data";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn, formatPrice } from "@/lib/utils";
import {
  ChevronRight,
  Star,
  Heart,
  Truck,
  RotateCcw,
  Shield,
  Minus,
  Plus,
  Check
} from "lucide-react";
import Link from "next/link";
import { use } from "react";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  const { slug } = use(params);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);

  // Find product
  const product = products.find(p => p.slug === slug) || products[0];

  // Related products
  const relatedProducts = products.filter(p => p.id !== product.id).slice(0, 4);

  const discount = product.compareAtPrice
    ? Math.round((1 - product.price / product.compareAtPrice) * 100)
    : 0;

  return (
    <>
      <Header />
      <main className="min-h-screen bg-white">
        <div className="container mx-auto px-4 py-8">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link href="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-4 h-4" />
            <Link href="/collections/all" className="hover:text-primary transition-colors">All Bottles</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900">{product.name}</span>
          </nav>

          {/* Product Section */}
          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Product Images */}
            <div className="space-y-4">
              {/* Main Image */}
              <div className="aspect-square bg-gradient-to-br from-gray-100 to-gray-200 rounded-2xl flex items-center justify-center relative overflow-hidden">
                <span className="text-[150px]">{product.icon || "💧"}</span>

                {/* Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  {product.isNew && (
                    <Badge className="bg-secondary text-secondary-foreground">New</Badge>
                  )}
                  {discount > 0 && (
                    <Badge className="bg-red-500 text-white">-{discount}% OFF</Badge>
                  )}
                  {product.isBestseller && (
                    <Badge className="bg-accent text-accent-foreground">Bestseller</Badge>
                  )}
                </div>

                {/* Wishlist */}
                <button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  className="absolute top-4 right-4 p-3 rounded-full bg-white shadow-md hover:shadow-lg transition-shadow"
                >
                  <Heart className={cn(
                    "w-6 h-6 transition-colors",
                    isWishlisted ? "fill-red-500 text-red-500" : "text-gray-400"
                  )} />
                </button>
              </div>

              {/* Thumbnail Images */}
              <div className="flex gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <button
                    key={i}
                    className={cn(
                      "w-20 h-20 rounded-lg bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center border-2 transition-colors",
                      i === 1 ? "border-primary" : "border-transparent hover:border-gray-300"
                    )}
                  >
                    <span className="text-3xl opacity-50">{product.icon || "💧"}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div>
              {/* Brand */}
              <p className="text-sm text-primary font-medium uppercase tracking-wide mb-2">
                {product.brand}
              </p>

              {/* Title */}
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>

              {/* Rating */}
              {product.rating && (
                <div className="flex items-center gap-3 mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={cn(
                          "w-5 h-5",
                          i < Math.floor(product.rating!)
                            ? "fill-yellow-400 text-yellow-400"
                            : "text-gray-200"
                        )}
                      />
                    ))}
                  </div>
                  <span className="text-gray-600">
                    {product.rating} ({product.reviewCount} reviews)
                  </span>
                </div>
              )}

              {/* Price */}
              <div className="flex items-center gap-4 mb-6">
                <span className="text-3xl font-bold text-gray-900">
                  {formatPrice(product.price)}
                </span>
                {product.compareAtPrice && (
                  <>
                    <span className="text-xl text-gray-400 line-through">
                      {formatPrice(product.compareAtPrice)}
                    </span>
                    <Badge className="bg-red-100 text-red-600">
                      Save {formatPrice(product.compareAtPrice - product.price)}
                    </Badge>
                  </>
                )}
              </div>

              {/* Description */}
              <p className="text-gray-600 mb-6 leading-relaxed">
                {product.description}
              </p>

              {/* Specs */}
              <div className="grid grid-cols-2 gap-4 mb-6 p-4 bg-gray-50 rounded-xl">
                {product.size && (
                  <div>
                    <span className="text-sm text-gray-500">Size</span>
                    <p className="font-medium">{product.size}</p>
                  </div>
                )}
                {product.material && (
                  <div>
                    <span className="text-sm text-gray-500">Material</span>
                    <p className="font-medium">{product.material}</p>
                  </div>
                )}
              </div>

              {/* Color Selection */}
              {product.colors && product.colors.length > 0 && (
                <div className="mb-6">
                  <h3 className="text-sm font-medium text-gray-700 mb-3">
                    Color: <span className="text-gray-500">Option {selectedColor + 1}</span>
                  </h3>
                  <div className="flex gap-3">
                    {product.colors.map((color, i) => (
                      <button
                        key={i}
                        onClick={() => setSelectedColor(i)}
                        className={cn(
                          "w-10 h-10 rounded-full border-2 transition-all",
                          selectedColor === i
                            ? "border-primary ring-2 ring-primary ring-offset-2"
                            : "border-gray-200 hover:border-gray-400"
                        )}
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-gray-700 mb-3">Quantity</h3>
                <div className="flex items-center gap-4">
                  <div className="flex items-center border rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-gray-100 transition-colors"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:bg-gray-100 transition-colors"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                  <span className="text-sm text-green-600 flex items-center gap-1">
                    <Check className="w-4 h-4" />
                    In Stock
                  </span>
                </div>
              </div>

              {/* Add to Cart */}
              <div className="flex gap-4 mb-8">
                <Button size="lg" className="flex-1 h-14 text-lg">
                  Add to Cart — {formatPrice(product.price * quantity)}
                </Button>
                <Button size="lg" variant="secondary" className="h-14">
                  Buy Now
                </Button>
              </div>

              {/* Trust Badges */}
              <div className="grid grid-cols-3 gap-4 p-4 bg-gray-50 rounded-xl">
                <div className="text-center">
                  <Truck className="w-6 h-6 mx-auto text-primary mb-2" />
                  <p className="text-xs font-medium">Free Shipping</p>
                  <p className="text-xs text-gray-500">Orders $50+</p>
                </div>
                <div className="text-center">
                  <RotateCcw className="w-6 h-6 mx-auto text-primary mb-2" />
                  <p className="text-xs font-medium">Easy Returns</p>
                  <p className="text-xs text-gray-500">30-day policy</p>
                </div>
                <div className="text-center">
                  <Shield className="w-6 h-6 mx-auto text-primary mb-2" />
                  <p className="text-xs font-medium">Secure Checkout</p>
                  <p className="text-xs text-gray-500">SSL encrypted</p>
                </div>
              </div>
            </div>
          </div>

          {/* Product Details Tabs */}
          <div className="mb-16">
            <div className="border-b mb-8">
              <div className="flex gap-8">
                <button className="pb-4 border-b-2 border-primary text-primary font-medium">
                  Description
                </button>
                <button className="pb-4 border-b-2 border-transparent text-gray-500 hover:text-gray-700">
                  Specifications
                </button>
                <button className="pb-4 border-b-2 border-transparent text-gray-500 hover:text-gray-700">
                  Reviews ({product.reviewCount})
                </button>
              </div>
            </div>

            <div className="prose max-w-none">
              <p className="text-gray-600 leading-relaxed">
                {product.description} This premium water bottle is designed with your active lifestyle in mind.
                Whether you&apos;re hitting the gym, hiking a trail, or just staying hydrated at your desk,
                this bottle delivers reliable performance every time.
              </p>
              <h3 className="text-lg font-semibold mt-6 mb-4">Key Features</h3>
              <ul className="list-disc pl-6 space-y-2 text-gray-600">
                <li>100% BPA-free construction for safe hydration</li>
                <li>Durable design built to last for years</li>
                <li>Easy-to-clean wide mouth opening</li>
                <li>Leak-proof lid for worry-free transport</li>
                <li>Dishwasher safe for convenient cleaning</li>
              </ul>
            </div>
          </div>

          {/* Related Products */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-8">
              You May Also Like
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
