'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Heart, ShoppingCart, Star } from 'lucide-react';
import { useStore } from '@/lib/store';
import type { Product } from '@/lib/api';

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const discountedPrice = product.price * (1 - product.discountPercentage / 100);
  const inWishlist = isInWishlist(product.id);

  return (
    <div className="glass-card rounded-2xl overflow-hidden group">
      <div className="relative aspect-square bg-white/30 overflow-hidden">
        <Link href={`/products/${product.id}`}>
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          />
        </Link>

        {product.discountPercentage > 5 && (
          <span className="absolute top-3 left-3 px-2.5 py-1 gradient-bg text-white text-xs font-bold rounded-lg">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}

        <button
          onClick={() => toggleWishlist(product)}
          className={`absolute top-3 right-3 p-2 rounded-full transition-all ${
            inWishlist
              ? 'bg-primary text-white shadow-lg'
              : 'glass hover:bg-white/80'
          }`}
        >
          <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
        </button>

        <div className="absolute bottom-0 inset-x-0 p-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
          <button
            onClick={() => addToCart(product)}
            className="w-full py-2.5 gradient-bg text-white rounded-xl text-sm font-semibold flex items-center justify-center gap-2 hover:opacity-90 transition-opacity shadow-lg"
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </button>
        </div>
      </div>

      <div className="p-4">
        <p className="text-xs text-accent font-medium uppercase tracking-wide mb-1">
          {product.category}
        </p>
        <Link href={`/products/${product.id}`}>
          <h3 className="font-semibold text-sm leading-snug line-clamp-2 hover:text-primary transition-colors">
            {product.title}
          </h3>
        </Link>

        <div className="flex items-center gap-1 mt-2">
          <Star className="w-3.5 h-3.5 fill-accent text-accent" />
          <span className="text-xs font-medium">{product.rating.toFixed(1)}</span>
          <span className="text-xs text-muted">({product.stock} in stock)</span>
        </div>

        <div className="flex items-center gap-2 mt-2">
          <span className="text-lg font-bold gradient-text">
            ${discountedPrice.toFixed(2)}
          </span>
          {product.discountPercentage > 5 && (
            <span className="text-sm text-muted line-through">
              ${product.price.toFixed(2)}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
