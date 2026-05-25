'use client';

import { useState } from 'react';
import { ShoppingCart, Heart, Minus, Plus, Check } from 'lucide-react';
import { useStore } from '@/lib/store';
import type { Product } from '@/lib/api';

export default function AddToCartButton({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isInWishlist, setCartOpen } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const inWishlist = isInWishlist(product.id);

  const handleAdd = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="mt-6 space-y-3">
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 glass-card rounded-xl px-2 py-1">
          <button
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="p-2 rounded-lg hover:bg-white/60 transition-colors"
          >
            <Minus className="w-4 h-4" />
          </button>
          <span className="w-8 text-center font-semibold">{quantity}</span>
          <button
            onClick={() => setQuantity(quantity + 1)}
            className="p-2 rounded-lg hover:bg-white/60 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={handleAdd}
          disabled={product.stock === 0}
          className={`flex-1 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${
            added
              ? 'bg-green-500 text-white'
              : 'gradient-bg text-white hover:opacity-90 shadow-lg shadow-primary/25'
          } disabled:opacity-50 disabled:cursor-not-allowed`}
        >
          {added ? (
            <>
              <Check className="w-5 h-5" />
              Added!
            </>
          ) : (
            <>
              <ShoppingCart className="w-5 h-5" />
              Add to Cart
            </>
          )}
        </button>

        <button
          onClick={() => toggleWishlist(product)}
          className={`p-3.5 rounded-xl transition-all ${
            inWishlist
              ? 'gradient-bg text-white'
              : 'glass-card hover:bg-white/60'
          }`}
        >
          <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
        </button>
      </div>

      {added && (
        <button
          onClick={() => setCartOpen(true)}
          className="w-full py-2.5 bg-white/60 border border-glass-border rounded-xl text-sm font-medium hover:bg-white/80 transition-colors"
        >
          View Cart
        </button>
      )}
    </div>
  );
}
