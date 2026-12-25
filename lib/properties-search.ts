import { searchProperties } from '@/lib/data';
import type { PropertyFilters, SearchProperty } from '@/types';

export const propertiesPerBatch = 10;
export const maximumBudget = 50_000_000_000;
export const maximumArea = 500;
export const propertySortOrders = [
  'recent',
  'price-descending',
  'price-ascending',
] as const;
export type PropertySortOrder = (typeof propertySortOrders)[number];

export const initialPropertiesFilters: PropertyFilters = {
  dealType: 'all',
  kind: 'all',
  neighborhood: 'all',
  minimumPrice: '',
  maximumPrice: '',
  minimumArea: '',
  maximumArea: '',
  bedrooms: 'all',
  amenities: [],
};

export const neighborhoods = [
  { value: 'all', label: 'محله‌' },
  { value: 'زعفرانیه', label: 'زعفرانیه' },
  { value: 'لواسان', label: 'لواسان' },
  { value: 'فرمانیه', label: 'فرمانیه' },
  { value: 'قیطریه', label: 'قیطریه' },
];

export const propertyKinds = [
  { value: 'all', label: 'نوع ملک' },
  { value: 'آپارتمان', label: 'آپارتمان' },
  { value: 'ویلا', label: 'ویلا' },
  { value: 'پنت‌هاوس', label: 'پنت‌هاوس' },
];

export const dealTypes = [
  { value: 'all', label: 'نوع معامله' },
  { value: 'فروش', label: 'فروش' },
  { value: 'رهن و اجاره', label: 'رهن و اجاره' },
];


export const bedroomOptions = [
  { value: 'all', label: 'تعداد اتاق خواب' },
  { value: '1', label: '۱ خواب' },
  { value: '2', label: '۲ خواب' },
  { value: '3', label: '۳ خواب' },
  { value: '4', label: '۴ خواب' },
];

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

export type ResettablePropertyFilter =
  | 'dealType'
  | 'kind'
  | 'neighborhood';

export function parseLocalizedNumber(value: string) {
  const persianDigits = '۰۱۲۳۴۵۶۷۸۹';
  const arabicDigits = '٠١٢٣٤٥٦٧٨٩';
  const normalized = value
    .replace(/[۰-۹]/g, (digit) => String(persianDigits.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String(arabicDigits.indexOf(digit)))
    .replace(/[^\d]/g, '');

  return normalized ? Number(normalized) : undefined;
}

export function getFiltersFromSearchParams(
  searchParams: URLSearchParams,
): PropertyFilters {
  const readValue = (key: string, fallback: string) =>
    searchParams.has(key) ? (searchParams.get(key) ?? fallback) : fallback;

  return {
    dealType: readValue('dealType', initialPropertiesFilters.dealType),
    kind: readValue('kind', initialPropertiesFilters.kind),
    neighborhood: readValue(
      'neighborhood',
      initialPropertiesFilters.neighborhood,
    ),
    minimumPrice: readValue(
      'minimumPrice',
      initialPropertiesFilters.minimumPrice,
    ),
    maximumPrice: readValue(
      'maximumPrice',
      initialPropertiesFilters.maximumPrice,
    ),
    minimumArea: readValue('minimumArea', initialPropertiesFilters.minimumArea),
    maximumArea: readValue('maximumArea', initialPropertiesFilters.maximumArea),
    bedrooms: readValue('bedrooms', initialPropertiesFilters.bedrooms),
    amenities: searchParams.getAll('amenities'),
  };
}

export function getSortOrderFromSearchParams(
  searchParams: URLSearchParams,
): PropertySortOrder {
  const sortOrder = searchParams.get('sort');
  return propertySortOrders.find((option) => option === sortOrder) ?? 'recent';
}

export function updateSortSearchParam(sortOrder: PropertySortOrder) {
  const params = new URLSearchParams(window.location.search);
  params.set('sort', sortOrder);

  const query = params.toString();
  const nextUrl = `${window.location.pathname}${
    query ? `?${query}` : ''
  }${window.location.hash}`;
  const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;

  if (nextUrl !== currentUrl) {
    window.history.replaceState(null, '', nextUrl);
  }
}

export function updateFilterSearchParams(filters: PropertyFilters) {
  const params = new URLSearchParams(window.location.search);
  const filterKeys = [
    'city',
    'dealType',
    'kind',
    'neighborhood',
    'minimumPrice',
    'maximumPrice',
    'minimumArea',
    'maximumArea',
    'bedrooms',
    'amenities',
  ];

  filterKeys.forEach((key) => params.delete(key));
  if (filters.dealType !== initialPropertiesFilters.dealType) {
    params.set('dealType', filters.dealType);
  }
  if (filters.kind !== initialPropertiesFilters.kind) {
    params.set('kind', filters.kind);
  }
  if (filters.neighborhood !== initialPropertiesFilters.neighborhood) {
    params.set('neighborhood', filters.neighborhood);
  }
  if (filters.minimumPrice) params.set('minimumPrice', filters.minimumPrice);
  if (filters.maximumPrice) params.set('maximumPrice', filters.maximumPrice);
  if (filters.minimumArea) params.set('minimumArea', filters.minimumArea);
  if (filters.maximumArea) params.set('maximumArea', filters.maximumArea);
  if (filters.bedrooms !== initialPropertiesFilters.bedrooms) {
    params.set('bedrooms', filters.bedrooms);
  }
  filters.amenities.forEach((amenity) => params.append('amenities', amenity));

  const query = params.toString();
  const nextUrl = `${window.location.pathname}${
    query ? `?${query}` : ''
  }${window.location.hash}`;
  const currentUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;

  if (nextUrl !== currentUrl) {
    window.history.replaceState(null, '', nextUrl);
  }
}

export function getMatchingProperties(
  filters: PropertyFilters,
): SearchProperty[] {
  const minimumPrice = parseLocalizedNumber(filters.minimumPrice);
  const maximumPrice = parseLocalizedNumber(filters.maximumPrice);
  const minimumArea = parseLocalizedNumber(filters.minimumArea);
  const maximumArea = parseLocalizedNumber(filters.maximumArea);

  return searchProperties.filter((property) => {
    const price = parseLocalizedNumber(property.price) ?? 0;
    const area = parseLocalizedNumber(property.area) ?? 0;

    return (
      (filters.dealType === 'all' || property.type === filters.dealType) &&
      (filters.kind === 'all' || property.kind === filters.kind) &&
      (filters.neighborhood === 'all' ||
        property.neighborhood === filters.neighborhood) &&
      (minimumPrice === undefined || price >= minimumPrice) &&
      (maximumPrice === undefined || price <= maximumPrice) &&
      (minimumArea === undefined || area >= minimumArea) &&
      (maximumArea === undefined || area <= maximumArea) &&
      (filters.bedrooms === 'all' ||
        parseLocalizedNumber(property.bedrooms) === Number(filters.bedrooms)) &&
      filters.amenities.every((amenity) => property.amenities.includes(amenity))
    );
  });
}
