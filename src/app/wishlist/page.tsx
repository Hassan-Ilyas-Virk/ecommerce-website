'use client';

import Link from 'next/link';
import { Heart } from 'lucide-react';
import { useStore } from '@/lib/store';
import ProductCard from '@/components/ProductCard';

export default function WishlistPage() {
  const { wishlist } = useStore();

  if (wishlist.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
        <Heart className="w-20 h-20 mx-auto text-muted/20 mb-6" />
        <h1 className="text-3xl font-bold mb-3">Your Wishlist is Empty</h1>
        <p className="text-muted mb-8">Save items you love for later.</p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-7 py-3.5 gradient-bg text-white rounded-xl font-semibold hover:opacity-90 transition-opacity"
        >
          Explore Products
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Wishlist</h1>
        <p className="text-muted text-sm mt-1">
          {wishlist.length} item(s) saved
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {wishlist.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
}
