import Link from 'next/link';
import { getProductsByCategory, getCategories } from '@/lib/api';
import ProductCard from '@/components/ProductCard';

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [productsData, categories] = await Promise.all([
    getProductsByCategory(slug),
    getCategories(),
  ]);

  const categoryName =
    categories.find((c) => c.slug === slug)?.name || slug;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted mb-6">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
        <span>/</span>
        <span className="text-foreground capitalize">{categoryName}</span>
      </nav>

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold capitalize">{categoryName}</h1>
          <p className="text-muted text-sm mt-1">
            {productsData.total} products found
          </p>
        </div>
      </div>

      {/* Category chips */}
      <div className="flex flex-wrap gap-2 mb-8">
        <Link
          href="/products"
          className="px-4 py-2 rounded-full glass text-sm font-medium hover:bg-white/60 transition-colors"
        >
          All
        </Link>
        {categories.slice(0, 12).map((cat) => (
          <Link
            key={cat.slug}
            href={`/category/${cat.slug}`}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
              cat.slug === slug
                ? 'gradient-bg text-white shadow-lg'
                : 'glass hover:bg-white/60'
            }`}
          >
            {cat.name}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {productsData.products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {productsData.products.length === 0 && (
        <div className="text-center py-20">
          <p className="text-2xl mb-2">No products found</p>
          <p className="text-muted">Try a different category</p>
        </div>
      )}
    </div>
  );
}
