'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { CheckCircle2, CreditCard, Shield } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useLanguage } from '@/lib/language-context';
import { useCart } from '@/lib/cart-context';

export default function CheckoutPage() {
  const { t, locale } = useLanguage();
  const { items, total, clearCart } = useCart();
  const router = useRouter();
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const handleCheckout = async () => {
    setIsProcessing(true);
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsProcessing(false);
    setOrderComplete(true);
    clearCart();
  };

  if (orderComplete) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-2xl mx-auto text-center space-y-6">
            <div className="w-24 h-24 rounded-full bg-green-500/20 border-2 border-green-500 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-12 h-12 text-green-500" />
            </div>
            <h2 className="text-4xl font-bold text-gold">{t('orderConfirmed')}</h2>
            <p className="text-lg text-muted-foreground">
              Your order has been successfully placed! Check your email for order details and download links.
            </p>
            <div className="glass rounded-xl p-6 space-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Order Number:</span>
                <span className="font-mono font-bold text-gold">#NH{Math.floor(Math.random() * 10000)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Total Amount:</span>
                <span className="font-bold text-gold">${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Status:</span>
                <span className="text-green-500 font-medium">Confirmed</span>
              </div>
            </div>
            <div className="flex gap-4 justify-center pt-4">
              <Button
                className="bg-primary hover:bg-primary/90"
                onClick={() => router.push('/')}
              >
                Continue Shopping
              </Button>
              <Button
                variant="outline"
                className="border-secondary text-secondary bg-transparent"
                onClick={() => router.push('/support')}
              >
                {t('contactSupport')}
              </Button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  if (items.length === 0) {
    router.push('/cart');
    return null;
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">
          <span className="text-gold">{t('checkout')}</span>
        </h1>

        <div className="grid lg:grid-cols-[1fr_400px] gap-8">
          {/* Checkout Form */}
          <div className="space-y-6">
            {/* Payment Method */}
            <div className="glass rounded-xl p-6">
              <h2 className="text-xl font-semibold text-gold mb-4 flex items-center gap-2">
                <CreditCard className="w-5 h-5" />
                Payment Information (Mock)
              </h2>
              <div className="space-y-4">
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                  <p className="text-sm text-yellow-200">
                    This is a demo checkout. No real payment will be processed.
                  </p>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cardName">Cardholder Name</Label>
                  <Input
                    id="cardName"
                    placeholder="John Doe"
                    className="bg-black/50 border-white/20"
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="cardNumber">Card Number</Label>
                  <Input
                    id="cardNumber"
                    placeholder="4242 4242 4242 4242"
                    className="bg-black/50 border-white/20"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="expiry">Expiry Date</Label>
                    <Input
                      id="expiry"
                      placeholder="MM/YY"
                      className="bg-black/50 border-white/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="cvv">CVV</Label>
                    <Input
                      id="cvv"
                      placeholder="123"
                      className="bg-black/50 border-white/20"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Billing Information */}
            <div className="glass rounded-xl p-6">
              <h2 className="text-xl font-semibold text-gold mb-4">Billing Information</h2>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First Name</Label>
                    <Input
                      id="firstName"
                      placeholder="John"
                      className="bg-black/50 border-white/20"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last Name</Label>
                    <Input
                      id="lastName"
                      placeholder="Doe"
                      className="bg-black/50 border-white/20"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="john@example.com"
                    className="bg-black/50 border-white/20"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="glass rounded-xl p-6 space-y-4">
              <h2 className="text-2xl font-bold text-gold">{t('orderSummary')}</h2>

              <div className="space-y-3 border-t border-white/10 pt-4">
                {items.map((item) => (
                  <div key={item.product.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {item.product.title[locale]} x{item.quantity}
                    </span>
                    <span className="font-medium">${(item.product.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>

              <div className="flex justify-between text-xl font-bold border-t border-white/10 pt-4">
                <span>{t('total')}:</span>
                <span className="text-gold">${total.toFixed(2)}</span>
              </div>

              <Button
                className="w-full bg-primary hover:bg-primary/90 text-white h-12 text-lg glow-blue"
                onClick={handleCheckout}
                disabled={isProcessing}
              >
                {isProcessing ? 'Processing...' : `Pay $${total.toFixed(2)}`}
              </Button>

              <div className="flex items-center gap-2 text-sm text-muted-foreground justify-center pt-2">
                <Shield className="w-4 h-4" />
                <span>Secure checkout (Demo mode)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
