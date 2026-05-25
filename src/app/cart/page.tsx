'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, Trash2, ShoppingBag, ArrowLeft } from 'lucide-react';
import { useStore } from '@/lib/store';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, getCartTotal, clearCart } = useStore();
  const total = getCartTotal();
  const shipping = total > 50 ? 0 : 9.99;
  const tax = total * 0.08;

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
        <ShoppingBag className="w-20 h-20 mx-auto text-muted/20 mb-6" />
        <h1 className="text-3xl font-bold mb-3">Your Cart is Empty</h1>
        <p className="text-muted mb-8">Looks like you haven&apos;t added any items yet.</p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-7 py-3.5 gradient-bg text-white rounded-xl font-semibold hover:opacity-90 transition-opacity"
        >
          Start Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">Shopping Cart</h1>
          <p className="text-muted text-sm mt-1">{cart.length} item(s) in your cart</p>
        </div>
        <button
          onClick={clearCart}
          className="text-sm text-red-500 hover:underline font-medium"
        >
          Clear Cart
        </button>
      </div>

      <div className="grid lg:grid-cols-[1fr_380px] gap-8">
        {/* Cart Items */}
        <div className="space-y-4">
          {cart.map((item) => {
            const discounted =
              item.product.price * (1 - item.product.discountPercentage / 100);
            return (
              <div
                key={item.product.id}
                className="glass-card rounded-xl p-5 flex gap-5"
              >
                <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-xl overflow-hidden shrink-0 bg-white/50">
                  <Image
                    src={item.product.thumbnail}
                    alt={item.product.title}
                    fill
                    className="object-cover"
                    sizes="128px"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <Link
                    href={`/products/${item.product.id}`}
                    className="font-semibold hover:text-primary transition-colors line-clamp-1"
                  >
                    {item.product.title}
                  </Link>
                  <p className="text-xs text-muted capitalize mt-1">
                    {item.product.category}
                    {item.product.brand && ` · ${item.product.brand}`}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className="text-lg font-bold gradient-text">
                      ${discounted.toFixed(2)}
                    </span>
                    {item.product.discountPercentage > 5 && (
                      <span className="text-sm text-muted line-through">
                        ${item.product.price.toFixed(2)}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        className="p-1.5 rounded-lg glass hover:bg-white/60 transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center font-semibold text-sm">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        className="p-1.5 rounded-lg glass hover:bg-white/60 transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.product.id)}
                      className="p-2 rounded-lg hover:bg-red-50 text-red-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Order Summary */}
        <div className="lg:sticky lg:top-32 h-fit">
          <div className="glass-card rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-bold">Order Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted">Subtotal</span>
                <span className="font-medium">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Shipping</span>
                <span className="font-medium">
                  {shipping === 0 ? (
                    <span className="text-green-600">Free</span>
                  ) : (
                    `$${shipping.toFixed(2)}`
                  )}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Tax (8%)</span>
                <span className="font-medium">${tax.toFixed(2)}</span>
              </div>
              <hr className="border-glass-border" />
              <div className="flex justify-between text-lg">
                <span className="font-bold">Total</span>
                <span className="font-bold gradient-text">
                  ${(total + shipping + tax).toFixed(2)}
                </span>
              </div>
            </div>

            {shipping > 0 && (
              <p className="text-xs text-accent font-medium">
                Add ${(50 - total).toFixed(2)} more for free shipping!
              </p>
            )}

            <Link
              href="/checkout"
              className="block w-full py-3.5 gradient-bg text-white rounded-xl text-center font-semibold hover:opacity-90 transition-opacity shadow-lg shadow-primary/25"
            >
              Proceed to Checkout
            </Link>

            <Link
              href="/products"
              className="flex items-center justify-center gap-2 w-full py-3 bg-white/60 border border-glass-border rounded-xl font-medium hover:bg-white/80 transition-colors text-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
