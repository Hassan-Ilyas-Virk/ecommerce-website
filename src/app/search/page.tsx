import Link from 'next/link';
import { Search } from 'lucide-react';
import { getProducts } from '@/lib/api';
import ProductCard from '@/components/ProductCard';

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const params = await searchParams;
  const query = params.q || '';

  const results = query
    ? await getProducts({ q: query, limit: 20 })
    : { products: [], total: 0 };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <nav className="flex items-center gap-2 text-sm text-muted mb-6">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <span>/</span>
        <span className="text-foreground">Search</span>
      </nav>

      <div className="flex items-center gap-3 mb-8">
        <Search className="w-6 h-6 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">
            {query ? `Results for "${query}"` : 'Search Products'}
          </h1>
          {query && (
            <p className="text-muted text-sm mt-1">
              {results.total} products found
            </p>
          )}
        </div>
      </div>

      {results.products.length > 0 ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {results.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : query ? (
        <div className="text-center py-20">
          <Search className="w-16 h-16 mx-auto text-muted/30 mb-4" />
          <p className="text-xl font-semibold mb-2">No results found</p>
          <p className="text-muted">Try adjusting your search terms</p>
          <Link
            href="/products"
            className="inline-flex mt-6 px-6 py-3 gradient-bg text-white rounded-xl font-semibold hover:opacity-90 transition-opacity"
          >
            Browse All Products
          </Link>
        </div>
      ) : (
        <div className="text-center py-20">
          <Search className="w-16 h-16 mx-auto text-muted/30 mb-4" />
          <p className="text-xl font-semibold">Start searching</p>
          <p className="text-muted mt-1">Use the search bar above to find products</p>
        </div>
      )}
    </div>
  );
}
