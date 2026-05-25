'use client';

import Image from 'next/image';
import Link from 'next/link';
import { X, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { useStore } from '@/lib/store';

export default function CartDrawer() {
  const { cart, isCartOpen, setCartOpen, removeFromCart, updateQuantity, getCartTotal } =
    useStore();

  if (!isCartOpen) return null;

  const total = getCartTotal();

  return (
    <div className="fixed inset-0 z-[100]">
      <div
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        onClick={() => setCartOpen(false)}
      />
      <div className="absolute right-0 top-0 h-full w-full max-w-md glass-strong shadow-2xl animate-slideIn flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-5 border-b border-glass-border">
          <h2 className="text-lg font-bold flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-primary" />
            Cart ({cart.length})
          </h2>
          <button
            onClick={() => setCartOpen(false)}
            className="p-2 rounded-xl hover:bg-white/50 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-16 h-16 mx-auto text-muted/30 mb-4" />
              <p className="text-muted font-medium">Your cart is empty</p>
              <p className="text-sm text-muted/70 mt-1">Start shopping to add items</p>
            </div>
          ) : (
            cart.map((item) => {
              const discounted =
                item.product.price * (1 - item.product.discountPercentage / 100);
              return (
                <div
                  key={item.product.id}
                  className="flex gap-4 p-3 rounded-xl bg-white/40 border border-glass-border"
                >
                  <div className="relative w-20 h-20 rounded-lg overflow-hidden shrink-0 bg-white/50">
                    <Image
                      src={item.product.thumbnail}
                      alt={item.product.title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-semibold line-clamp-1">
                      {item.product.title}
                    </h4>
                    <p className="text-sm font-bold gradient-text mt-1">
                      ${discounted.toFixed(2)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity - 1)
                        }
                        className="p-1 rounded-lg hover:bg-white/60 border border-glass-border transition-colors"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-sm font-medium w-6 text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.product.id, item.quantity + 1)
                        }
                        className="p-1 rounded-lg hover:bg-white/60 border border-glass-border transition-colors"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="ml-auto p-1.5 rounded-lg hover:bg-red-50 text-red-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-5 border-t border-glass-border space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-muted font-medium">Subtotal</span>
              <span className="text-xl font-bold gradient-text">
                ${total.toFixed(2)}
              </span>
            </div>
            <Link
              href="/checkout"
              onClick={() => setCartOpen(false)}
              className="block w-full py-3 gradient-bg text-white rounded-xl text-center font-semibold hover:opacity-90 transition-opacity"
            >
              Proceed to Checkout
            </Link>
            <Link
              href="/cart"
              onClick={() => setCartOpen(false)}
              className="block w-full py-3 bg-white/60 border border-glass-border rounded-xl text-center font-medium hover:bg-white/80 transition-colors"
            >
              View Full Cart
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
