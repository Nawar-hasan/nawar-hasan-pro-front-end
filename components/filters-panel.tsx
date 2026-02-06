'use client';

import { useState } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Checkbox } from '@/components/ui/checkbox';
import { useLanguage } from '@/lib/language-context';

interface FiltersPanelProps {
  onFilterChange: (filters: any) => void;
}

export function FiltersPanel({ onFilterChange }: FiltersPanelProps) {
  const { t } = useLanguage();
  const [priceRange, setPriceRange] = useState([0, 500]);
  const [showMobile, setShowMobile] = useState(false);

  const platforms = [
    { id: 'web', label: 'Web' },
    { id: 'android', label: 'Android' },
    { id: 'ios', label: 'iOS' },
  ];

  const licenses = [
    { id: 'single', label: 'Single-use' },
    { id: 'developer', label: 'Developer' },
    { id: 'extended', label: 'Extended' },
  ];

  const ratings = [
    { id: '4+', label: '4+ Stars' },
    { id: '3+', label: '3+ Stars' },
  ];

  return (
    <>
      {/* Mobile Filter Button */}
      <Button
        variant="outline"
        className="lg:hidden mb-4 w-full border-primary/30 bg-transparent"
        onClick={() => setShowMobile(!showMobile)}
      >
        <SlidersHorizontal className="w-4 h-4 mr-2" />
        {t('filters')}
      </Button>

      {/* Filters Panel */}
      <div
        className={`
          ${showMobile ? 'fixed inset-0 z-50 bg-black/95 p-6 overflow-y-auto lg:relative lg:bg-transparent' : 'hidden lg:block'}
          glass rounded-xl p-6 space-y-6
        `}
      >
        {/* Mobile Close Button */}
        {showMobile && (
          <div className="flex items-center justify-between mb-4 lg:hidden">
            <h3 className="text-lg font-semibold text-gold">{t('filters')}</h3>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowMobile(false)}
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        )}

        {/* Price Range */}
        <div className="space-y-3">
          <Label className="text-gold font-semibold">{t('priceRange')}</Label>
          <div className="space-y-4">
            <Slider
              value={priceRange}
              onValueChange={setPriceRange}
              max={500}
              step={10}
              className="w-full"
            />
            <div className="flex items-center justify-between text-sm text-muted-foreground">
              <span>${priceRange[0]}</span>
              <span>${priceRange[1]}</span>
            </div>
          </div>
        </div>

        {/* Platform */}
        <div className="space-y-3 border-t border-white/10 pt-6">
          <Label className="text-gold font-semibold">{t('platform')}</Label>
          <div className="space-y-2">
            {platforms.map((platform) => (
              <div key={platform.id} className="flex items-center space-x-2">
                <Checkbox id={platform.id} />
                <label
                  htmlFor={platform.id}
                  className="text-sm text-foreground cursor-pointer"
                >
                  {platform.label}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* License Type */}
        <div className="space-y-3 border-t border-white/10 pt-6">
          <Label className="text-gold font-semibold">{t('license')}</Label>
          <div className="space-y-2">
            {licenses.map((license) => (
              <div key={license.id} className="flex items-center space-x-2">
                <Checkbox id={license.id} />
                <label
                  htmlFor={license.id}
                  className="text-sm text-foreground cursor-pointer"
                >
                  {license.label}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Rating */}
        <div className="space-y-3 border-t border-white/10 pt-6">
          <Label className="text-gold font-semibold">{t('rating')}</Label>
          <div className="space-y-2">
            {ratings.map((rating) => (
              <div key={rating.id} className="flex items-center space-x-2">
                <Checkbox id={rating.id} />
                <label
                  htmlFor={rating.id}
                  className="text-sm text-foreground cursor-pointer"
                >
                  {rating.label}
                </label>
              </div>
            ))}
          </div>
        </div>

        {/* Apply Filters (Mobile) */}
        {showMobile && (
          <Button
            className="w-full bg-primary hover:bg-primary/90 lg:hidden"
            onClick={() => setShowMobile(false)}
          >
            Apply Filters
          </Button>
        )}
      </div>
    </>
  );
}
