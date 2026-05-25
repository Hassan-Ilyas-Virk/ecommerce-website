'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { SlidersHorizontal } from 'lucide-react';

export default function ProductFilters({ currentSort }: { currentSort: string }) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleSort = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set('sort', value);
    params.set('page', '1');
    router.push(`/products?${params.toString()}`);
  };

  return (
    <div className="flex items-center justify-between gap-4">
      <div className="flex items-center gap-2 text-sm text-muted">
        <SlidersHorizontal className="w-4 h-4" />
        <span>Sort by:</span>
      </div>
      <select
        value={currentSort}
        onChange={(e) => handleSort(e.target.value)}
        className="px-4 py-2 rounded-xl bg-white/60 border border-glass-border text-sm outline-none focus:border-primary cursor-pointer"
      >
        <option value="rating">Top Rated</option>
        <option value="price-asc">Price: Low to High</option>
        <option value="price-desc">Price: High to Low</option>
        <option value="newest">Newest First</option>
      </select>
    </div>
  );
}
