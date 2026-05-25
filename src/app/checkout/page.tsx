'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  CreditCard,
  MapPin,
  CheckCircle,
  ShoppingBag,
  Lock,
  ArrowLeft,
} from 'lucide-react';
import { useStore } from '@/lib/store';

type Step = 'shipping' | 'payment' | 'confirmation';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, getCartTotal, clearCart } = useStore();
  const [step, setStep] = useState<Step>('shipping');
  const [shipping, setShipping] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    country: '',
  });
  const [payment, setPayment] = useState({
    card: '',
    expiry: '',
    cvv: '',
    nameOnCard: '',
  });

  const total = getCartTotal();
  const shippingCost = total > 50 ? 0 : 9.99;
  const tax = total * 0.08;
  const grandTotal = total + shippingCost + tax;

  if (cart.length === 0 && step !== 'confirmation') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-20 text-center">
        <ShoppingBag className="w-20 h-20 mx-auto text-muted/20 mb-6" />
        <h1 className="text-3xl font-bold mb-3">No Items to Checkout</h1>
        <p className="text-muted mb-8">Add some items to your cart first.</p>
        <Link
          href="/products"
          className="inline-flex items-center gap-2 px-7 py-3.5 gradient-bg text-white rounded-xl font-semibold hover:opacity-90 transition-opacity"
        >
          Browse Products
        </Link>
      </div>
    );
  }

  if (step === 'confirmation') {
    return (
      <div className="max-w-lg mx-auto px-4 sm:px-6 py-20 text-center">
        <div className="glass-card rounded-2xl p-10 animate-fadeInUp">
          <div className="w-20 h-20 mx-auto rounded-full bg-green-100 flex items-center justify-center mb-6">
            <CheckCircle className="w-10 h-10 text-green-600" />
          </div>
          <h1 className="text-3xl font-bold mb-3">Order Confirmed!</h1>
          <p className="text-muted mb-2">
            Thank you for your order. Your order number is:
          </p>
          <p className="text-2xl font-bold gradient-text mb-6">
            #MH-{Math.random().toString(36).substring(2, 8).toUpperCase()}
          </p>
          <p className="text-sm text-muted mb-8">
            A confirmation email has been sent to {shipping.email || 'your email'}.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-7 py-3.5 gradient-bg text-white rounded-xl font-semibold hover:opacity-90 transition-opacity"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    );
  }

  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStep('payment');
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    clearCart();
    setStep('confirmation');
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      <button
        onClick={() => (step === 'payment' ? setStep('shipping') : router.back())}
        className="flex items-center gap-2 text-sm text-muted hover:text-foreground transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        {step === 'payment' ? 'Back to Shipping' : 'Back to Cart'}
      </button>

      <h1 className="text-3xl font-bold mb-8">Checkout</h1>

      {/* Steps indicator */}
      <div className="flex items-center gap-4 mb-10">
        {[
          { key: 'shipping', label: 'Shipping', icon: MapPin },
          { key: 'payment', label: 'Payment', icon: CreditCard },
          { key: 'confirmation', label: 'Confirm', icon: CheckCircle },
        ].map(({ key, label, icon: Icon }, i) => (
          <div key={key} className="flex items-center gap-4 flex-1">
            <div
              className={`flex items-center gap-2 ${
                step === key || (key === 'shipping' && step === 'payment')
                  ? 'text-primary'
                  : 'text-muted'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold ${
                  step === key
                    ? 'gradient-bg text-white'
                    : key === 'shipping' && step === 'payment'
                    ? 'bg-green-100 text-green-600'
                    : 'bg-white/60 border border-glass-border'
                }`}
              >
                {key === 'shipping' && step === 'payment' ? (
                  <CheckCircle className="w-4 h-4" />
                ) : (
                  <Icon className="w-4 h-4" />
                )}
              </div>
              <span className="text-sm font-medium hidden sm:inline">{label}</span>
            </div>
            {i < 2 && (
              <div
                className={`flex-1 h-0.5 rounded ${
                  (i === 0 && step === 'payment') ? 'gradient-bg' : 'bg-glass-border'
                }`}
              />
            )}
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-[1fr_350px] gap-8">
        {/* Form */}
        <div>
          {step === 'shipping' && (
            <form onSubmit={handleShippingSubmit} className="glass-card rounded-xl p-6 space-y-4">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <MapPin className="w-5 h-5 text-primary" />
                Shipping Information
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  value={shipping.name}
                  onChange={(e) => setShipping({ ...shipping, name: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-white/60 border border-glass-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
                />
                <input
                  type="email"
                  placeholder="Email"
                  required
                  value={shipping.email}
                  onChange={(e) => setShipping({ ...shipping, email: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-white/60 border border-glass-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
                />
              </div>
              <input
                type="text"
                placeholder="Street Address"
                required
                value={shipping.address}
                onChange={(e) => setShipping({ ...shipping, address: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/60 border border-glass-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
              />
              <div className="grid sm:grid-cols-3 gap-4">
                <input
                  type="text"
                  placeholder="City"
                  required
                  value={shipping.city}
                  onChange={(e) => setShipping({ ...shipping, city: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-white/60 border border-glass-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
                />
                <input
                  type="text"
                  placeholder="ZIP Code"
                  required
                  value={shipping.zip}
                  onChange={(e) => setShipping({ ...shipping, zip: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-white/60 border border-glass-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
                />
                <input
                  type="text"
                  placeholder="Country"
                  required
                  value={shipping.country}
                  onChange={(e) => setShipping({ ...shipping, country: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-white/60 border border-glass-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 gradient-bg text-white rounded-xl font-semibold hover:opacity-90 transition-opacity mt-2"
              >
                Continue to Payment
              </button>
            </form>
          )}

          {step === 'payment' && (
            <form onSubmit={handlePaymentSubmit} className="glass-card rounded-xl p-6 space-y-4">
              <h2 className="text-lg font-bold flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-primary" />
                Payment Details
              </h2>
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-lg bg-green-50 text-green-700 text-xs font-medium">
                <Lock className="w-3.5 h-3.5" />
                Your payment information is secure and encrypted
              </div>
              <input
                type="text"
                placeholder="Name on Card"
                required
                value={payment.nameOnCard}
                onChange={(e) => setPayment({ ...payment, nameOnCard: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/60 border border-glass-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
              />
              <input
                type="text"
                placeholder="Card Number"
                required
                value={payment.card}
                onChange={(e) => setPayment({ ...payment, card: e.target.value })}
                className="w-full px-4 py-3 rounded-xl bg-white/60 border border-glass-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
                maxLength={19}
              />
              <div className="grid grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="MM/YY"
                  required
                  value={payment.expiry}
                  onChange={(e) => setPayment({ ...payment, expiry: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-white/60 border border-glass-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
                  maxLength={5}
                />
                <input
                  type="text"
                  placeholder="CVV"
                  required
                  value={payment.cvv}
                  onChange={(e) => setPayment({ ...payment, cvv: e.target.value })}
                  className="px-4 py-3 rounded-xl bg-white/60 border border-glass-border focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm"
                  maxLength={4}
                />
              </div>
              <button
                type="submit"
                className="w-full py-3.5 gradient-bg text-white rounded-xl font-semibold hover:opacity-90 transition-opacity mt-2 flex items-center justify-center gap-2"
              >
                <Lock className="w-4 h-4" />
                Place Order - ${grandTotal.toFixed(2)}
              </button>
            </form>
          )}
        </div>

        {/* Order Summary */}
        <div className="lg:sticky lg:top-32 h-fit">
          <div className="glass-card rounded-xl p-6 space-y-4">
            <h2 className="text-lg font-bold">Order Summary</h2>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.product.id} className="flex gap-3">
                  <div className="relative w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-white/50">
                    <Image
                      src={item.product.thumbnail}
                      alt={item.product.title}
                      fill
                      className="object-cover"
                      sizes="56px"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium line-clamp-1">{item.product.title}</p>
                    <p className="text-xs text-muted">Qty: {item.quantity}</p>
                  </div>
                  <p className="text-sm font-semibold shrink-0">
                    ${(
                      item.product.price *
                      (1 - item.product.discountPercentage / 100) *
                      item.quantity
                    ).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
            <hr className="border-glass-border" />
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted">Subtotal</span>
                <span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Shipping</span>
                <span>{shippingCost === 0 ? <span className="text-green-600">Free</span> : `$${shippingCost.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Tax</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <hr className="border-glass-border" />
              <div className="flex justify-between text-lg">
                <span className="font-bold">Total</span>
                <span className="font-bold gradient-text">${grandTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
