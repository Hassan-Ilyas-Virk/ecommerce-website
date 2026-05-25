import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Truck, Shield, RotateCcw, Headphones, Star, Zap } from 'lucide-react';
import { getProducts, getCategories } from '@/lib/api';
import ProductCard from '@/components/ProductCard';

const CATEGORY_ICONS: Record<string, string> = {
  smartphones: '📱',
  laptops: '💻',
  fragrances: '🧴',
  skincare: '✨',
  groceries: '🛒',
  'home-decoration': '🏠',
  furniture: '🪑',
  tops: '👕',
  'womens-dresses': '👗',
  'womens-shoes': '👠',
  'mens-shirts': '👔',
  'mens-shoes': '👞',
  'mens-watches': '⌚',
  'womens-watches': '⌚',
  'womens-bags': '👜',
  'womens-jewellery': '💎',
  sunglasses: '🕶️',
  automotive: '🚗',
  motorcycle: '🏍️',
  lighting: '💡',
  tablets: '📱',
  'sports-accessories': '⚽',
  vehicle: '🚙',
  'kitchen-accessories': '🍳',
  'mobile-accessories': '📲',
  beauty: '💄',
};

export default async function Home() {
  const [featured, deals, categories] = await Promise.all([
    getProducts({ limit: 8, sortBy: 'rating', order: 'desc' }),
    getProducts({ limit: 4, sortBy: 'discountPercentage', order: 'desc' }),
    getCategories(),
  ]);

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 gradient-bg-soft" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="animate-fadeInUp">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-6 text-sm font-medium">
                <Zap className="w-4 h-4 text-accent" />
                <span>Summer Collection 2026</span>
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight">
                Discover
                <span className="gradient-text"> Premium </span>
                Products
              </h1>
              <p className="mt-5 text-lg text-muted max-w-lg leading-relaxed">
                Explore our curated marketplace with thousands of products from top
                brands. Unbeatable prices, fast shipping, and hassle-free returns.
              </p>
              <div className="flex flex-wrap gap-4 mt-8">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 px-7 py-3.5 gradient-bg text-white rounded-xl font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
                >
                  Shop Now
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/category/smartphones"
                  className="inline-flex items-center gap-2 px-7 py-3.5 glass-card rounded-xl font-semibold hover:bg-white/80 transition-colors"
                >
                  Browse Categories
                </Link>
              </div>
            </div>

            <div className="hidden lg:grid grid-cols-2 gap-4">
              {featured.products.slice(0, 4).map((product, i) => (
                <Link
                  key={product.id}
                  href={`/products/${product.id}`}
                  className={`glass-card rounded-2xl overflow-hidden ${
                    i % 2 === 1 ? 'mt-8' : ''
                  }`}
                >
                  <div className="relative aspect-square">
                    <Image
                      src={product.thumbnail}
                      alt={product.title}
                      fill
                      className="object-cover"
                      sizes="250px"
                    />
                  </div>
                  <div className="p-3">
                    <p className="text-xs font-semibold line-clamp-1">{product.title}</p>
                    <p className="text-sm font-bold gradient-text">${product.price}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Features Strip */}
      <section className="border-y border-glass-border glass">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Truck, text: 'Free Shipping', sub: 'On orders over $50' },
              { icon: Shield, text: 'Secure Payment', sub: '100% protected' },
              { icon: RotateCcw, text: 'Easy Returns', sub: '30-day guarantee' },
              { icon: Headphones, text: '24/7 Support', sub: 'Always here to help' },
            ].map(({ icon: Icon, text, sub }) => (
              <div key={text} className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl gradient-bg-soft">
                  <Icon className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold">{text}</p>
                  <p className="text-xs text-muted">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold">Shop by Category</h2>
            <p className="text-sm text-muted mt-1">Browse our wide range of categories</p>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-primary hover:underline flex items-center gap-1"
          >
            View All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 gap-3">
          {categories.slice(0, 16).map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="glass-card rounded-xl p-4 text-center hover:border-primary/30 transition-all group"
            >
              <span className="text-2xl block mb-2">
                {CATEGORY_ICONS[cat.slug] || '📦'}
              </span>
              <span className="text-xs font-medium text-foreground/80 group-hover:text-primary transition-colors capitalize line-clamp-1">
                {cat.name}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-bold">Top Rated Products</h2>
            <p className="text-sm text-muted mt-1">Highest rated by our customers</p>
          </div>
          <Link
            href="/products"
            className="text-sm font-semibold text-primary hover:underline flex items-center gap-1"
          >
            See All <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {featured.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Promo Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
        <div className="gradient-bg rounded-2xl p-8 sm:p-12 text-white relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative">
            <h2 className="text-3xl sm:text-4xl font-bold">Mega Summer Sale</h2>
            <p className="mt-3 text-white/80 text-lg max-w-md">
              Get up to 50% off on selected items. Limited time offer, don&apos;t miss out!
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 mt-6 px-7 py-3 bg-white text-primary rounded-xl font-semibold hover:bg-white/90 transition-colors"
            >
              Shop the Sale <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* Hot Deals */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl gradient-bg">
              <Star className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold">Hot Deals</h2>
              <p className="text-sm text-muted mt-0.5">Best discounts right now</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {deals.products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </div>
  );
}
