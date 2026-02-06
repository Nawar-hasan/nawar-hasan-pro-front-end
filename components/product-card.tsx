'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Star, ShoppingCart, Eye } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useLanguage } from '@/lib/language-context';
import type { Product } from '@/lib/mock-data';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { locale, t } = useLanguage();

  return (
    <div className="glass glass-hover rounded-xl overflow-hidden group">
      {/* Image */}
      <Link href={`/product/${product.id}`} className="block relative aspect-video overflow-hidden">
        <Image
          src={product.images[0] || "/placeholder.svg"}
          alt={product.title[locale]}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-110"
        />
        {product.featured && (
          <Badge className="absolute top-3 left-3 bg-secondary text-secondary-foreground">
            {t('featured')}
          </Badge>
        )}
        {product.demo_url && (
          <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Eye className="w-8 h-8 text-white" />
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-4 space-y-3">
        {/* Category Badge */}
        <div className="flex items-center justify-between">
          <Badge variant="outline" className="text-xs border-primary text-primary">
            {t(product.category.replace('-', '') as any)}
          </Badge>
          <div className="flex items-center gap-1">
            <Star className="w-4 h-4 fill-secondary text-secondary" />
            <span className="text-sm font-medium">{product.rating}</span>
            <span className="text-xs text-muted-foreground">({product.reviews_count})</span>
          </div>
        </div>

        {/* Title */}
        <Link href={`/product/${product.id}`}>
          <h3 className="font-semibold text-lg leading-tight hover:text-gold transition-colors line-clamp-2">
            {product.title[locale]}
          </h3>
        </Link>

        {/* Description */}
        <p className="text-sm text-muted-foreground line-clamp-2">
          {product.short_description[locale]}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-1">
          {product.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-xs px-2 py-1 rounded bg-white/5 text-muted-foreground"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Price & Actions */}
        <div className="flex items-center justify-between pt-2 border-t border-white/10">
          <div>
            <span className="text-2xl font-bold text-gold">
              ${product.price}
            </span>
            <span className="text-xs text-muted-foreground ml-1">
              {t('currency')}
            </span>
          </div>
          <div className="flex gap-2">
            <Button
              size="sm"
              variant="outline"
              className="border-primary text-primary hover:bg-primary hover:text-primary-foreground bg-transparent"
            >
              <ShoppingCart className="w-4 h-4" />
            </Button>
            <Link href={`/product/${product.id}`}>
              <Button
                size="sm"
                className="bg-primary hover:bg-primary/90 glow-blue-hover"
              >
                {t('viewDetails')}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
