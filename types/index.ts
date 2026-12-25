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
  amenities: readonly string[];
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
