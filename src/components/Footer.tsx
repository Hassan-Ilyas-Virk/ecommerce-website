import Link from 'next/link';
import { Package } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="mt-auto glass-strong border-t border-glass-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 rounded-xl gradient-bg flex items-center justify-center">
                <Package className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold gradient-text">MarketHub</span>
            </Link>
            <p className="text-sm text-muted leading-relaxed">
              Your one-stop destination for premium products at unbeatable prices.
              Shop with confidence.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Shop</h3>
            <div className="space-y-2 text-sm text-muted">
              <Link href="/products" className="block hover:text-primary transition-colors">All Products</Link>
              <Link href="/category/smartphones" className="block hover:text-primary transition-colors">Smartphones</Link>
              <Link href="/category/laptops" className="block hover:text-primary transition-colors">Laptops</Link>
              <Link href="/category/fragrances" className="block hover:text-primary transition-colors">Fragrances</Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Account</h3>
            <div className="space-y-2 text-sm text-muted">
              <Link href="/cart" className="block hover:text-primary transition-colors">Cart</Link>
              <Link href="/wishlist" className="block hover:text-primary transition-colors">Wishlist</Link>
              <Link href="/checkout" className="block hover:text-primary transition-colors">Checkout</Link>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-3">Support</h3>
            <div className="space-y-2 text-sm text-muted">
              <p>help@markethub.com</p>
              <p>1-800-MARKET</p>
              <p>Mon - Fri, 9am - 6pm</p>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-glass-border flex flex-col sm:flex-row justify-between items-center gap-4 text-sm text-muted">
          <p>&copy; 2026 MarketHub. All rights reserved.</p>
          <div className="flex gap-6">
            <span className="hover:text-primary cursor-pointer transition-colors">Privacy</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Terms</span>
            <span className="hover:text-primary cursor-pointer transition-colors">Cookies</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
