'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/lib/language-context';
import { useCart } from '@/lib/cart-context';
import { Badge } from '@/components/ui/badge';

export default function CartPage() {
  const { t, locale } = useLanguage();
  const { items, removeFromCart, updateQuantity, total } = useCart();

  if (items.length === 0) {
    return (
      <div className="min-h-screen">
        <Navbar />
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-md mx-auto text-center space-y-6">
            <div className="w-24 h-24 rounded-full glass mx-auto flex items-center justify-center">
              <ShoppingBag className="w-12 h-12 text-muted-foreground" />
            </div>
            <h2 className="text-3xl font-bold text-gold">{t('emptyCart')}</h2>
            <p className="text-muted-foreground">
              Start adding products to your cart to see them here
            </p>
            <Link href="/">
              <Button className="bg-primary hover:bg-primary/90">
                {t('continueShopping')}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8">
          <span className="text-gold">{t('cartTitle')}</span>
        </h1>

        <div className="grid lg:grid-cols-[1fr_400px] gap-8">
          {/* Cart Items */}
          <div className="space-y-4">
            {items.map((item) => (
              <div key={item.product.id} className="glass rounded-xl p-6">
                <div className="flex gap-4">
                  {/* Product Image */}
                  <Link
                    href={`/product/${item.product.id}`}
                    className="relative w-32 h-32 rounded-lg overflow-hidden flex-shrink-0"
                  >
                    <Image
                      src={item.product.images[0] || "/placeholder.svg"}
                      alt={item.product.title[locale]}
                      fill
                      className="object-cover"
                    />
                  </Link>

                  {/* Product Info */}
                  <div className="flex-1 space-y-2">
                    <div className="flex items-start justify-between">
                      <div>
                        <Link href={`/product/${item.product.id}`}>
                          <h3 className="font-semibold text-lg hover:text-gold transition-colors">
                            {item.product.title[locale]}
                          </h3>
                        </Link>
                        <Badge variant="outline" className="mt-2 border-primary text-primary">
                          {t(item.product.category.replace('-', '') as any)}
                        </Badge>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="w-5 h-5" />
                      </Button>
                    </div>

                    {/* Add-ons */}
                    {item.selectedAddons.length > 0 && (
                      <div className="space-y-1">
                        <p className="text-sm text-muted-foreground">Add-ons:</p>
                        {item.selectedAddons.map(addonId => {
                          const addon = item.product.support_options.find(a => a.id === addonId);
                          return addon ? (
                            <div key={addonId} className="text-sm text-foreground">
                              • {addon.title[locale]} (+${addon.price})
                            </div>
                          ) : null;
                        })}
                      </div>
                    )}

                    {/* Quantity & Price */}
                    <div className="flex items-center justify-between pt-2">
                      <div className="flex items-center gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 bg-transparent"
                          onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                        >
                          <Minus className="w-4 h-4" />
                        </Button>
                        <span className="w-12 text-center font-medium">{item.quantity}</span>
                        <Button
                          variant="outline"
                          size="icon"
                          className="h-8 w-8 bg-transparent"
                          onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                        >
                          <Plus className="w-4 h-4" />
                        </Button>
                      </div>
                      <div className="text-2xl font-bold text-gold">
                        ${(item.product.price * item.quantity).toFixed(2)}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:sticky lg:top-24 h-fit">
            <div className="glass rounded-xl p-6 space-y-4">
              <h2 className="text-2xl font-bold text-gold">{t('orderSummary')}</h2>

              <div className="space-y-2 border-t border-white/10 pt-4">
                <div className="flex justify-between text-muted-foreground">
                  <span>{t('subtotal')}:</span>
                  <span>${total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted-foreground">
                  <span>Tax:</span>
                  <span>$0.00</span>
                </div>
              </div>

              <div className="flex justify-between text-xl font-bold border-t border-white/10 pt-4">
                <span>{t('total')}:</span>
                <span className="text-gold">${total.toFixed(2)}</span>
              </div>

              <Link href="/checkout">
                <Button className="w-full bg-primary hover:bg-primary/90 text-white h-12 text-lg glow-blue">
                  {t('checkout')}
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>

              <Link href="/">
                <Button variant="outline" className="w-full border-primary/30 bg-transparent">
                  {t('continueShopping')}
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
