import {
  Briefcase,
  Building2,
  Headphones,
  HeartPulse,
  Landmark,
  PackageCheck,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Truck,
  Utensils,
} from 'lucide-react';
import type { IndustryItem, PillarItem } from '../data/content';

export function PillarIcon({ name }: { name: PillarItem['icon'] }) {
  const props = { size: 20, strokeWidth: 1.5, 'aria-hidden': true as const };
  switch (name) {
    case 'shield-check':
      return <ShieldCheck {...props} />;
    case 'package-check':
      return <PackageCheck {...props} />;
    case 'sliders':
      return <SlidersHorizontal {...props} />;
    case 'headphones':
      return <Headphones {...props} />;
  }
}

export function IndustryIcon({ name }: { name: IndustryItem['icon'] }) {
  const props = { size: 20, strokeWidth: 1.5, 'aria-hidden': true as const };
  switch (name) {
    case 'building':
      return <Building2 {...props} />;
    case 'utensils':
      return <Utensils {...props} />;
    case 'shopping-bag':
      return <ShoppingBag {...props} />;
    case 'truck':
      return <Truck {...props} />;
    case 'briefcase':
      return <Briefcase {...props} />;
    case 'heart-pulse':
      return <HeartPulse {...props} />;
    case 'landmark':
      return <Landmark {...props} />;
  }
}
