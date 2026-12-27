export type Property = {
  id: string;
  title: string;
  city: string;
  neighborhood: string;
  price: string;
  image: string;
  area: string;
  bedrooms: string;
  type: string;
};

export type SectionHeadingProps = {
  kicker: string;
  title: string;
  description: string;
  action?: string;
  actionHref?: string;
};

export type SearchProperty = Property & {
  kind: string;
  deedType: PropertyDeedType;
  amenities: readonly string[];
  featured?: boolean;
  gallery?: readonly { src: string; alt: string }[];
  yearBuilt?: string;
  bathrooms?: string;
  description: string;
  floor?: string;
  unit?: string;
  address?: string;
};

export type PropertyFilters = {
  dealType: string;
  kind: string;
  neighborhood: string;
  minimumPrice: string;
  maximumPrice: string;
  minimumArea: string;
  maximumArea: string;
  bedrooms: string;
  amenities: string[];
};

export type PropertySortOrder =
  | 'recent'
  | 'price-descending'
  | 'price-ascending';

export type PropertyDeedType =
  | 'تک‌برگ'
  | 'دفترچه‌ای'
  | 'قولنامه‌ای'
  | 'مبایعه‌نامه‌ای'
  | 'شورایی'
  | 'اوقافی'
  | 'تعاونی/واگذاری'
  | 'نامشخص';

export type UpdatePropertyFilter = <K extends keyof PropertyFilters>(
  key: K,
  value: PropertyFilters[K],
) => void;

export type UpdateRangeFilter = (
  minimumKey: 'minimumPrice' | 'minimumArea',
  maximumKey: 'maximumPrice' | 'maximumArea',
  rangeMaximum: number,
  target: 'minimum' | 'maximum',
  value: string,
) => void;

export type ResettablePropertyFilter = 'dealType' | 'kind' | 'neighborhood';
