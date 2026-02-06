'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { Star, ShoppingCart, ExternalLink, Download, MessageCircle, Shield, Clock } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Checkbox } from '@/components/ui/checkbox';
import { useLanguage } from '@/lib/language-context';
import { mockProducts } from '@/lib/mock-data';

export default function ProductDetailPage() {
  const params = useParams();
  const { locale, t } = useLanguage();
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  const product = mockProducts.find(p => p.id === params.id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gold mb-4">Product Not Found</h1>
          <Link href="/">
            <Button className="bg-primary">Go Home</Button>
          </Link>
        </div>
      </div>
    );
  }

  const totalPrice = product.price + selectedAddons.reduce((sum, addonId) => {
    const addon = product.support_options.find(a => a.id === addonId);
    return sum + (addon?.price || 0);
  }, 0);

  return (
    <div className="min-h-screen">
      <Navbar />

      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="text-sm text-muted-foreground mb-6">
          <Link href="/" className="hover:text-foreground">Home</Link>
          {' / '}
          <Link href={`/${product.category}`} className="hover:text-foreground capitalize">
            {product.category}
          </Link>
          {' / '}
          <span className="text-foreground">{product.title[locale]}</span>
        </nav>

        <div className="grid lg:grid-cols-[1fr_400px] gap-8">
          {/* Left Column - Product Info */}
          <div className="space-y-6">
            {/* Image Gallery */}
            <div className="glass rounded-xl overflow-hidden">
              <div className="aspect-video relative bg-black/50">
                <Image
                  src={product.images[selectedImage] || "/placeholder.svg"}
                  alt={product.title[locale]}
                  fill
                  className="object-cover"
                />
                {product.demo_url && (
                  <div className="absolute inset-0 flex items-center justify-center bg-black/60">
                    <Button
                      size="lg"
                      className="bg-primary hover:bg-primary/90 glow-blue"
                    >
                      <ExternalLink className="w-5 h-5 mr-2" />
                      {t('liveDemo')}
                    </Button>
                  </div>
                )}
              </div>
              
              {/* Thumbnails */}
              <div className="flex gap-2 p-4 bg-black/30">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-all ${
                      selectedImage === index ? 'border-primary' : 'border-white/20'
                    }`}
                  >
                    <Image
                      src={image || "/placeholder.svg"}
                      alt={`Preview ${index + 1}`}
                      width={80}
                      height={80}
                      className="object-cover w-full h-full"
                    />
                  </button>
                ))}
              </div>
            </div>

            {/* Product Details Tabs */}
            <Tabs defaultValue="description" className="glass rounded-xl p-6">
              <TabsList className="grid grid-cols-4 lg:grid-cols-6 mb-6">
                <TabsTrigger value="description">{t('description')}</TabsTrigger>
                <TabsTrigger value="features">{t('features')}</TabsTrigger>
                <TabsTrigger value="files">{t('filesIncluded')}</TabsTrigger>
                <TabsTrigger value="requirements">{t('requirements')}</TabsTrigger>
                <TabsTrigger value="reviews">{t('reviews')}</TabsTrigger>
                <TabsTrigger value="qa">{t('qa')}</TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="space-y-4">
                <h3 className="text-xl font-semibold text-gold">About This Product</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {product.long_description[locale]}
                </p>
              </TabsContent>

              <TabsContent value="features" className="space-y-4">
                <h3 className="text-xl font-semibold text-gold">Key Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                      <span className="text-muted-foreground">{feature}</span>
                    </li>
                  ))}
                </ul>
              </TabsContent>

              <TabsContent value="files" className="space-y-4">
                <h3 className="text-xl font-semibold text-gold">Included Files</h3>
                <ul className="space-y-2">
                  {product.files_included.map((file, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <Download className="w-4 h-4 text-primary" />
                      <span className="text-muted-foreground">{file}</span>
                    </li>
                  ))}
                </ul>
              </TabsContent>

              <TabsContent value="requirements" className="space-y-4">
                <h3 className="text-xl font-semibold text-gold">Technical Requirements</h3>
                <div className="space-y-2">
                  <p className="text-muted-foreground">
                    <strong>Platform:</strong> {product.platform.join(', ')}
                  </p>
                  <p className="text-muted-foreground">
                    <strong>License:</strong> {product.license.join(', ')}
                  </p>
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="space-y-4">
                <h3 className="text-xl font-semibold text-gold">Customer Reviews</h3>
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex items-center gap-1">
                    <Star className="w-6 h-6 fill-secondary text-secondary" />
                    <span className="text-3xl font-bold">{product.rating}</span>
                  </div>
                  <div className="text-muted-foreground">
                    Based on {product.reviews_count} reviews
                  </div>
                </div>
                <p className="text-muted-foreground">No reviews yet. Be the first to review!</p>
              </TabsContent>

              <TabsContent value="qa" className="space-y-4">
                <h3 className="text-xl font-semibold text-gold">Questions & Answers</h3>
                <p className="text-muted-foreground">No questions yet. Ask the seller!</p>
              </TabsContent>
            </Tabs>

            {/* Seller Info */}
            <div className="glass rounded-xl p-6">
              <h3 className="text-xl font-semibold text-gold mb-4">{t('seller')}</h3>
              <div className="flex items-start justify-between">
                <div className="space-y-2">
                  <p className="font-semibold text-lg">{product.seller.name}</p>
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 fill-secondary text-secondary" />
                    <span className="font-medium">{product.seller.rating}</span>
                    <span className="text-muted-foreground text-sm">seller rating</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    Responds in {product.seller.response_time}
                  </div>
                </div>
                <Button variant="outline" className="border-primary text-primary bg-transparent">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  {t('contactSeller')}
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column - Purchase */}
          <div className="lg:sticky lg:top-24 h-fit space-y-4">
            {/* Price Card */}
            <div className="glass rounded-xl p-6 space-y-4">
              <div>
                <h1 className="text-2xl font-bold mb-2">{product.title[locale]}</h1>
                <div className="flex items-center gap-2 mb-4">
                  <Badge variant="outline" className="border-primary text-primary">
                    {t(product.category.replace('-', '') as any)}
                  </Badge>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-secondary text-secondary" />
                    <span className="font-medium">{product.rating}</span>
                    <span className="text-sm text-muted-foreground">({product.reviews_count})</span>
                  </div>
                </div>
              </div>

              <div className="border-t border-white/10 pt-4">
                <div className="text-4xl font-bold text-gold mb-2">
                  ${product.price}
                </div>
                <p className="text-sm text-muted-foreground">One-time payment</p>
              </div>

              {/* Add-ons */}
              {product.support_options.length > 0 && (
                <div className="border-t border-white/10 pt-4 space-y-3">
                  <h4 className="font-semibold text-gold">{t('addOns')}</h4>
                  {product.support_options.map((addon) => (
                    <div key={addon.id} className="flex items-start gap-2">
                      <Checkbox
                        id={addon.id}
                        checked={selectedAddons.includes(addon.id)}
                        onCheckedChange={(checked) => {
                          if (checked) {
                            setSelectedAddons([...selectedAddons, addon.id]);
                          } else {
                            setSelectedAddons(selectedAddons.filter(id => id !== addon.id));
                          }
                        }}
                      />
                      <label
                        htmlFor={addon.id}
                        className="flex-1 cursor-pointer"
                      >
                        <div className="font-medium">{addon.title[locale]}</div>
                        <div className="text-sm text-gold">+${addon.price}</div>
                      </label>
                    </div>
                  ))}
                </div>
              )}

              {/* Total */}
              {selectedAddons.length > 0 && (
                <div className="border-t border-white/10 pt-4">
                  <div className="flex items-center justify-between text-xl font-bold">
                    <span>{t('total')}:</span>
                    <span className="text-gold">${totalPrice.toFixed(2)}</span>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="space-y-2 pt-2">
                <Button
                  className="w-full bg-primary hover:bg-primary/90 text-white h-12 text-lg glow-blue"
                >
                  <ShoppingCart className="w-5 h-5 mr-2" />
                  {t('buyNow')}
                </Button>
                <Button
                  variant="outline"
                  className="w-full border-primary/30 h-12 bg-transparent"
                >
                  {t('addToCart')}
                </Button>
              </div>

              {/* Tags */}
              <div className="border-t border-white/10 pt-4">
                <div className="flex flex-wrap gap-2">
                  {product.tags.map((tag) => (
                    <Badge key={tag} variant="secondary" className="bg-white/5">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
