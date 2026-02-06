'use client';

import Link from 'next/link';
import { ArrowRight, Sparkles, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ProductCard } from '@/components/product-card';
import { useLanguage } from '@/lib/language-context';
import { mockProducts, categories } from '@/lib/mock-data';

export default function HomePage() {
  const { t, locale } = useLanguage();

  const featuredProducts = mockProducts.filter(p => p.featured);
  const latestProducts = mockProducts.slice(0, 3);

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/30 mb-4">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-muted-foreground">{t('heroSubtitle')}</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight">
            <span className="text-gold">{t('heroTitle')}</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {t('heroDescription')}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Button
              size="lg"
              className="bg-primary hover:bg-primary/90 text-white glow-blue text-lg h-12 px-8"
            >
              {t('browseProducts')}
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground text-lg h-12 px-8 bg-transparent"
            >
              {t('requestCustom')}
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-12 max-w-2xl mx-auto">
            <div className="glass rounded-lg p-4">
              <div className="text-3xl font-bold text-gold">500+</div>
              <div className="text-sm text-muted-foreground mt-1">{t('products')}</div>
            </div>
            <div className="glass rounded-lg p-4">
              <div className="text-3xl font-bold text-gold">10K+</div>
              <div className="text-sm text-muted-foreground mt-1">Happy Customers</div>
            </div>
            <div className="glass rounded-lg p-4">
              <div className="text-3xl font-bold text-gold">4.8★</div>
              <div className="text-sm text-muted-foreground mt-1">Average Rating</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="text-gold">Explore Categories</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Discover premium digital products across multiple categories
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/${category.id}`}
              className="glass glass-hover rounded-xl p-6 space-y-4 group"
            >
              <div className={`w-16 h-16 rounded-lg bg-gradient-to-br ${category.color} flex items-center justify-center text-3xl`}>
                {category.icon}
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-gold transition-colors">
                  {category.title[locale]}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {category.description[locale]}
                </p>
              </div>
              <div className="flex items-center text-primary text-sm font-medium">
                Browse {category.title[locale]}
                <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">
              <span className="text-gold">{t('featured')}</span> {t('products')}
            </h2>
            <p className="text-muted-foreground">Hand-picked premium products</p>
          </div>
          <Button variant="ghost" className="text-primary hidden md:flex">
            View All
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* Latest Products */}
      <section className="container mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <TrendingUp className="w-6 h-6 text-primary" />
              <h2 className="text-3xl md:text-4xl font-bold">
                <span className="text-gold">{t('newArrivals')}</span>
              </h2>
            </div>
            <p className="text-muted-foreground">Latest additions to our marketplace</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {latestProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 md:py-24">
        <div className="glass rounded-2xl p-8 md:p-12 text-center space-y-6 max-w-3xl mx-auto border border-primary/30">
          <h2 className="text-3xl md:text-4xl font-bold">
            Need a <span className="text-gold">Custom Solution</span>?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Our team of expert developers can build custom applications, integrations, and solutions tailored to your specific needs
          </p>
          <Button
            size="lg"
            className="bg-secondary text-secondary-foreground hover:bg-secondary/90 text-lg h-12 px-8"
          >
            {t('requestCustom')}
            <ArrowRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
