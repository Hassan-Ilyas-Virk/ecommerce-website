import { getProducts, getCategories } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import ProductFilters from './ProductFilters';

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string; sort?: string; category?: string }>;
}) {
  const params = await searchParams;
  const page = Number(params.page) || 1;
  const limit = 12;
  const skip = (page - 1) * limit;

  const sortMap: Record<string, { sortBy: string; order: string }> = {
    'price-asc': { sortBy: 'price', order: 'asc' },
    'price-desc': { sortBy: 'price', order: 'desc' },
    'rating': { sortBy: 'rating', order: 'desc' },
    'newest': { sortBy: 'id', order: 'desc' },
  };
  const sort = sortMap[params.sort || ''] || { sortBy: 'rating', order: 'desc' };

  const [productsData, categories] = await Promise.all([
    getProducts({ limit, skip, ...sort }),
    getCategories(),
  ]);

  const totalPages = Math.ceil(productsData.total / limit);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">All Products</h1>
        <p className="text-muted text-sm mt-1">
          Showing {productsData.products.length} of {productsData.total} products
        </p>
      </div>

      <div className="grid lg:grid-cols-[240px_1fr] gap-8">
        {/* Sidebar */}
        <aside className="space-y-6">
          <div className="glass-card rounded-xl p-5">
            <h3 className="font-semibold mb-3">Categories</h3>
            <div className="space-y-1">
              {categories.map((cat) => (
                <a
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  className="block px-3 py-2 rounded-lg text-sm hover:bg-white/50 text-foreground/70 hover:text-primary transition-colors capitalize"
                >
                  {cat.name}
                </a>
              ))}
            </div>
          </div>
        </aside>

        {/* Main content */}
        <div>
          <ProductFilters currentSort={params.sort || 'rating'} />

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 sm:gap-6 mt-6">
            {productsData.products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex justify-center gap-2 mt-10">
              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(
                  (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 2
                )
                .map((p, idx, arr) => (
                  <span key={p} className="flex items-center gap-2">
                    {idx > 0 && arr[idx - 1] !== p - 1 && (
                      <span className="text-muted">...</span>
                    )}
                    <a
                      href={`/products?page=${p}&sort=${params.sort || 'rating'}`}
                      className={`w-10 h-10 rounded-xl flex items-center justify-center text-sm font-medium transition-all ${
                        p === page
                          ? 'gradient-bg text-white shadow-lg'
                          : 'glass-card hover:bg-white/60'
                      }`}
                    >
                      {p}
                    </a>
                  </span>
                ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
