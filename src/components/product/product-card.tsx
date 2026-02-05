"use client";

import { useState } from "react";
import Link from "next/link";
import { Heart, Eye, ShoppingBag, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn, formatPrice } from "@/lib/utils";
import { Product } from "@/types";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isWishlisted, setIsWishlisted] = useState(false);

  const discount = product.compareAtPrice
    ? Math.round((1 - product.price / product.compareAtPrice) * 100)
    : 0;

  return (
    <div
      className="group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden rounded-xl bg-gray-100 mb-4">
        <Link href={`/products/${product.slug}`}>
          {/* Primary Image */}
          <div className={cn(
            "absolute inset-0 transition-opacity duration-300 flex items-center justify-center",
            isHovered && product.images[1] ? "opacity-0" : "opacity-100"
          )}>
            <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
              <span className="text-6xl opacity-50">{product.icon || "💧"}</span>
            </div>
          </div>

          {/* Hover Image */}
          {product.images[1] && (
            <div className={cn(
              "absolute inset-0 transition-opacity duration-300 flex items-center justify-center",
              isHovered ? "opacity-100" : "opacity-0"
            )}>
              <div className="w-full h-full bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
                <span className="text-6xl">{product.icon || "💧"}</span>
              </div>
            </div>
          )}
        </Link>

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          {product.isNew && (
            <Badge className="bg-secondary text-secondary-foreground">New</Badge>
          )}
          {discount > 0 && (
            <Badge className="bg-red-500 text-white">-{discount}%</Badge>
          )}
          {product.isBestseller && (
            <Badge className="bg-accent text-accent-foreground">Bestseller</Badge>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.preventDefault();
            setIsWishlisted(!isWishlisted);
          }}
          className="absolute top-3 right-3 p-2 rounded-full bg-white/80 hover:bg-white transition-colors shadow-sm"
        >
          <Heart className={cn(
            "w-5 h-5 transition-colors",
            isWishlisted ? "fill-red-500 text-red-500" : "text-gray-600"
          )} />
        </button>

        {/* Quick Actions */}
        <div className={cn(
          "absolute bottom-3 left-3 right-3 flex gap-2 transition-all duration-300",
          isHovered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        )}>
          <Button size="sm" className="flex-1 shadow-lg">
            <ShoppingBag className="w-4 h-4 mr-2" />
            Add to Cart
          </Button>
          <Button size="sm" variant="secondary" className="shadow-lg">
            <Eye className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Product Info */}
      <div>
        {/* Brand */}
        <p className="text-xs text-primary font-medium uppercase tracking-wide mb-1">
          {product.brand}
        </p>

        {/* Title */}
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-medium text-gray-900 hover:text-primary transition-colors line-clamp-2 mb-2">
            {product.name}
          </h3>
        </Link>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-1.5 mb-2">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star
                  key={i}
                  className={cn(
                    "w-4 h-4",
                    i < Math.floor(product.rating!)
                      ? "fill-yellow-400 text-yellow-400"
                      : "text-gray-200"
                  )}
                />
              ))}
            </div>
            <span className="text-sm text-gray-500">
              ({product.reviewCount})
            </span>
          </div>
        )}

        {/* Size/Volume */}
        {product.size && (
          <p className="text-sm text-gray-500 mb-2">{product.size}</p>
        )}

        {/* Price */}
        <div className="flex items-center gap-2">
          <span className="font-semibold text-lg text-gray-900">
            {formatPrice(product.price)}
          </span>
          {product.compareAtPrice && (
            <span className="text-gray-400 line-through text-sm">
              {formatPrice(product.compareAtPrice)}
            </span>
          )}
        </div>

        {/* Color Options */}
        {product.colors && product.colors.length > 0 && (
          <div className="flex gap-1 mt-3">
            {product.colors.slice(0, 5).map((color, i) => (
              <div
                key={i}
                className="w-5 h-5 rounded-full border-2 border-white shadow-sm"
                style={{ backgroundColor: color }}
              />
            ))}
            {product.colors.length > 5 && (
              <span className="text-xs text-gray-400 ml-1">
                +{product.colors.length - 5}
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
