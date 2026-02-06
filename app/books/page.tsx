'use client';

import { useState } from 'react';
import { ArrowUpDown } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { ProductCard } from '@/components/product-card';
import { FiltersPanel } from '@/components/filters-panel';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useLanguage } from '@/lib/language-context';
import { mockProducts } from '@/lib/mock-data';

export default function BooksPage() {
  const { t, locale } = useLanguage();
  const [sortBy, setSortBy] = useState('relevance');

  const categoryProducts = mockProducts.filter(p => p.category === 'books');

  return (
    <div className="min-h-screen">
      <Navbar />

      {/* Page Header */}
      <section className="container mx-auto px-4 py-12 border-b border-white/10">
        <div className="max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="text-gold">{t('booksCategory')}</span>
          </h1>
          <p className="text-lg text-muted-foreground">
            {t('booksDesc')} - Professional technical guides, e-books, and learning resources
          </p>
          <div className="flex items-center gap-4 mt-6">
            <span className="text-sm text-muted-foreground">
              {categoryProducts.length} products found
            </span>
          </div>
        </div>
      </section>

      {/* Products Grid with Filters */}
      <section className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-[280px_1fr] gap-8">
          {/* Filters Sidebar */}
          <aside>
            <FiltersPanel onFilterChange={(filters) => console.log(filters)} />
          </aside>

          {/* Products Grid */}
          <div className="space-y-6">
            {/* Sort Bar */}
            <div className="flex items-center justify-between glass rounded-xl p-4">
              <span className="text-sm text-muted-foreground">
                Showing {categoryProducts.length} results
              </span>
              <div className="flex items-center gap-2">
                <ArrowUpDown className="w-4 h-4 text-muted-foreground" />
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[180px] bg-transparent border-white/20">
                    <SelectValue placeholder={t('sortBy')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="relevance">{t('relevance')}</SelectItem>
                    <SelectItem value="latest">{t('latest')}</SelectItem>
                    <SelectItem value="price-low">{t('priceLowHigh')}</SelectItem>
                    <SelectItem value="price-high">{t('priceHighLow')}</SelectItem>
                    <SelectItem value="rating">{t('topRated')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Products */}
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {categoryProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
