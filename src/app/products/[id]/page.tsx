import Image from 'next/image';
import Link from 'next/link';
import { Star, Truck, Shield, RotateCcw } from 'lucide-react';
import { getProduct, getProductsByCategory } from '@/lib/api';
import ProductCard from '@/components/ProductCard';
import AddToCartButton from './AddToCartButton';

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await getProduct(Number(id));
  const related = await getProductsByCategory(product.category, { limit: 4 });
  const discountedPrice = product.price * (1 - product.discountPercentage / 100);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      {/* Breadcrumb */}
      <nav className="flex items-center gap-2 text-sm text-muted mb-6">
        <Link href="/" className="hover:text-primary transition-colors">Home</Link>
        <span>/</span>
        <Link href="/products" className="hover:text-primary transition-colors">Products</Link>
        <span>/</span>
        <Link href={`/category/${product.category}`} className="hover:text-primary transition-colors capitalize">
          {product.category}
        </Link>
        <span>/</span>
        <span className="text-foreground line-clamp-1">{product.title}</span>
      </nav>

      <div className="grid lg:grid-cols-2 gap-10">
        {/* Images */}
        <div className="space-y-4">
          <div className="relative aspect-square rounded-2xl overflow-hidden glass-card">
            <Image
              src={product.images[0] || product.thumbnail}
              alt={product.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            {product.discountPercentage > 5 && (
              <span className="absolute top-4 left-4 px-3 py-1.5 gradient-bg text-white text-sm font-bold rounded-lg">
                -{Math.round(product.discountPercentage)}%
              </span>
            )}
          </div>
          <div className="grid grid-cols-4 gap-3">
            {product.images.slice(0, 4).map((img, i) => (
              <div
                key={i}
                className="relative aspect-square rounded-xl overflow-hidden glass-card cursor-pointer"
              >
                <Image src={img} alt="" fill className="object-cover" sizes="120px" />
              </div>
            ))}
          </div>
        </div>

        {/* Info */}
        <div>
          <p className="text-sm font-medium text-accent uppercase tracking-wide mb-2">
            {product.brand || product.category}
          </p>
          <h1 className="text-3xl font-bold">{product.title}</h1>

          <div className="flex items-center gap-3 mt-3">
            <div className="flex items-center gap-1">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.round(product.rating)
                      ? 'fill-accent text-accent'
                      : 'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm font-medium">{product.rating.toFixed(1)}</span>
            <span className="text-sm text-muted">
              ({product.reviews?.length || 0} reviews)
            </span>
          </div>

          <div className="flex items-baseline gap-3 mt-5">
            <span className="text-4xl font-bold gradient-text">
              ${discountedPrice.toFixed(2)}
            </span>
            {product.discountPercentage > 5 && (
              <span className="text-xl text-muted line-through">
                ${product.price.toFixed(2)}
              </span>
            )}
          </div>

          <p className="mt-5 text-muted leading-relaxed">{product.description}</p>

          <div className="mt-5 flex items-center gap-2">
            <span
              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                product.stock > 10
                  ? 'bg-green-100 text-green-700'
                  : product.stock > 0
                  ? 'bg-yellow-100 text-yellow-700'
                  : 'bg-red-100 text-red-700'
              }`}
            >
              {product.stock > 10
                ? 'In Stock'
                : product.stock > 0
                ? `Only ${product.stock} left`
                : 'Out of Stock'}
            </span>
          </div>

          {product.tags && product.tags.length > 0 && (
            <div className="flex flex-wrap gap-2 mt-4">
              {product.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full glass text-xs font-medium"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          <AddToCartButton product={product} />

          {/* Perks */}
          <div className="grid grid-cols-3 gap-3 mt-8">
            {[
              { icon: Truck, label: 'Free Shipping' },
              { icon: Shield, label: 'Warranty' },
              { icon: RotateCcw, label: '30-Day Returns' },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="glass-card rounded-xl p-3 text-center"
              >
                <Icon className="w-5 h-5 mx-auto text-primary mb-1" />
                <p className="text-xs font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews */}
      {product.reviews && product.reviews.length > 0 && (
        <section className="mt-14">
          <h2 className="text-2xl font-bold mb-6">Customer Reviews</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {product.reviews.map((review, i) => (
              <div key={i} className="glass-card rounded-xl p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-white text-xs font-bold">
                    {review.reviewerName[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{review.reviewerName}</p>
                    <div className="flex items-center gap-0.5">
                      {Array.from({ length: 5 }).map((_, j) => (
                        <Star
                          key={j}
                          className={`w-3 h-3 ${
                            j < review.rating
                              ? 'fill-accent text-accent'
                              : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <p className="text-sm text-muted leading-relaxed">{review.comment}</p>
                <p className="text-xs text-muted/60 mt-2">
                  {new Date(review.date).toLocaleDateString()}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Related Products */}
      <section className="mt-14">
        <h2 className="text-2xl font-bold mb-6">Related Products</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {related.products
            .filter((p) => p.id !== product.id)
            .slice(0, 4)
            .map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
        </div>
      </section>
    </div>
  );
}
