import type {
  PropertyDeedType,
  PropertyFilters,
  PropertySortOrder,
} from '@/types';

export const homePageData = {
  brand: {
    name: 'املاک نور',
    tagline: 'شفاف، مطمئن، همراه',
    href: '/',
  },
  header: {
    navigationLabel: 'منوی اصلی',
    mobileMenuOpenLabel: 'باز کردن منو',
    mobileMenuCloseLabel: 'بستن منو',
    navigation: [
      { label: 'خانه', href: '/' },
      { label: 'جستجوی ملک', href: '/properties' },
      { label: 'درباره ما', href: '/about' },
    ],
    contactLabel: 'تماس با مشاور',
    contactHref: 'tel:+989188370774',
  },
  hero: {
    eyebrow: 'خرید، رهن و اجاره ملک',
    title: 'خانه‌ای که به شما می‌آید',
    description:
      'در محله‌های سنقر و اطراف، ملک مناسبتان را پیدا کنید و برای بازدید با مشاوران نور هماهنگ شوید.',
    image:
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=90',
    imageAlt: 'خانه‌ای مدرن با نمای سنگی و نورپردازی گرم',
    imageBadge: 'مشاور رسمی املاک نور',
  },
  propertiesSection: {
    kicker: 'پیشنهادهای نور',
    title: 'املاک منتخب',
    description: 'از واحد آپارتمانی لوکس تا ویلایی اکازیون',
    action: 'مشاهده همه',
    actionHref: '/properties',
  },
  favoriteLabel: 'افزودن به علاقه‌مندی‌ها',
  currency: 'تومان',
  neighborhoodsSection: {
    kicker: 'جستجو بر اساس مکان',
    title: 'محله‌های پرطرفدار',
    description: 'برای شروع، محله مورد نظر را انتخاب کنید.',
  },
  neighborhoods: [
    { title: 'شهرک شهرداری', listings: '۱۸ مورد', href: '/' },
    { title: 'سازمانی', listings: '۲۴ مورد', href: '/' },
    { title: 'ارشاد', listings: '۳۲ مورد', href: '/' },
  ],
  servicesSection: {
    kicker: 'همراه شما در معامله',
    title: 'چطور کمکتان می‌کنیم؟',
    description: 'برای انتخاب خانه‌ای مناسب، از خدمات ما استفاده کنید.',
  },
  services: [
    {
      icon: 'consult',
      title: 'مشاوره معامله',
      text: 'درباره قیمت، شرایط و مدارک با مشاور صحبت کنید.',
    },
    {
      icon: 'trust',
      title: 'مورد‌های بررسی‌شده',
      text: 'پیش از بازدید، مشخصات و شرایط ملک را ببینید.',
    },
    {
      icon: 'visit',
      title: 'هماهنگی بازدید',
      text: 'زمان بازدید را با مشاور ملک هماهنگ کنید.',
    },
  ],
  contact: {
    title: 'برای انتخاب ملک نیاز به راهنمایی دارید؟',
    description: 'مشاوران نور در تمام مراحل خرید و اجاره همراه شما هستند.',
    label: 'تماس با مشاور',
    href: 'tel:+989188370774',
  },
  about: {
    hero: {
      kicker: 'خانه / درباره نور',
      title: 'درباره املاک نور',
      tagline: 'شفاف، مطمئن، همراه',
      description:
        'املاک نور به خریداران و مستأجران کمک می‌کند تا در سنقر و اطراف آن ملک مناسبشان را پیدا کنند. از بررسی محله‌ها تا هماهنگی بازدید، کمک می‌کنیم گزینه‌ها را با دید روشن‌تر مقایسه کنید.',
      image: '/images/office.png',
      imageAlt: 'املاک نور',
    },
    steps: [
      {
        number: '۱',
        title: 'شناخت نیاز شما',
        description:
          'بودجه، محله و اولویت‌های شما را می‌پرسیم تا جست‌وجو را از گزینه‌های مناسب شروع کنیم.',
      },
      {
        number: '۲',
        title: 'انتخاب و بازدید',
        description:
          'گزینه‌ها را با هم مقایسه می‌کنیم و برای بازدید از ملک‌های منتخب هماهنگ می‌شویم.',
      },
      {
        number: '۳',
        title: 'همراهی تا معامله',
        description:
          'پیش از تصمیم نهایی، در بررسی شرایط معامله و مدارک ملک همراهتان هستیم.',
      },
    ],
    process: {
      kicker: 'از جست‌وجو تا تصمیم',
      title: 'چطور همراهتان هستیم؟',
    },
    consultation: {
      title: 'برای انتخاب ملک به راهنمایی نیاز دارید؟',
      description:
        'با مشاوران نور دربارهٔ محله، بودجه و گزینه‌هایی که در نظر دارید صحبت کنید.',
      href: 'tel:+989188370774',
      label: 'تماس با مشاور',
    },
  },
  footer: {
    links: [
      { label: 'خرید ملک', href: '/properties' },
      { label: 'رهن و اجاره', href: '/properties' },
      { label: 'درباره ما', href: '/about' },
    ],
    address: 'سنقر، شهرک شهرداری، خ ۱۰۴، جنب اداره ارشاد',
    phone: '۰۹۱۸ ۸۳۷ ۰۷۷۴',
    manager: 'به مدیریت حشمتی',
  },
} as const;

export const propertiesPerBatch = 10;
export const maximumBudget = 50_000_000_000;
export const maximumArea = 500;

export const propertySortOptions = [
  { value: 'recent', label: 'جدیدترین' },
  { value: 'price-descending', label: 'گران‌ترین' },
  { value: 'price-ascending', label: 'ارزان‌ترین' },
] as const satisfies readonly { value: PropertySortOrder; label: string }[];

export const propertySortOrders: readonly PropertySortOrder[] =
  propertySortOptions.map(({ value }) => value);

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
  { value: 'سرچقا', label: 'سرچقا' },
  { value: 'چمن‌پشم', label: 'چمن‌پشم' },
  { value: 'ارشاد', label: 'ارشاد' },
  { value: 'پیره', label: 'پیره' },
  { value: 'سازمانی', label: 'سازمانی' },
  { value: 'هادره', label: 'هادره' },
  { value: 'مسکن مهر', label: 'مسکن مهر' },
  { value: 'علی‌آباد', label: 'علی‌آباد' },
  { value: 'نیروی انتظامی فاز ۱', label: 'نیروی انتظامی فاز ۱' },
  { value: 'نیروی انتظامی فاز ۲', label: 'نیروی انتظامی فاز ۲' },
  { value: 'بشیرآباد', label: 'بشیرآباد' },
  { value: 'بسیج', label: 'بسیج' },
  { value: 'جهاد', label: 'جهاد' },
  { value: 'آزادگان', label: 'آزادگان' },
  { value: 'ولیعصر', label: 'ولیعصر' },
  { value: 'اندیشه', label: 'اندیشه' },
  { value: 'جانبازان', label: 'جانبازان' },
  { value: 'شهدا', label: 'شهدا' },
  { value: 'شهید ادیبی', label: 'شهید ادیبی' },
  { value: 'دادگستری', label: 'دادگستری' },
  { value: 'فاطمیه', label: 'فاطمیه' },
  { value: 'اسلام‌آباد', label: 'اسلام‌آباد' },
  { value: 'بهار', label: 'بهار' },
  { value: 'امام خمینی', label: 'امام خمینی' },
  { value: 'شهرداری', label: 'شهرداری' },
  { value: 'تاکسیرانی', label: 'تاکسیرانی' },
  { value: 'آفتابگردان', label: 'آفتابگردان' },
  { value: 'مجتمع مسکونی ترمینال', label: 'مجتمع مسکونی ترمینال' },
  { value: 'مجتمع فرهنگ', label: 'مجتمع فرهنگ' },
  { value: '۷۵ دستگاه', label: '۷۵ دستگاه' },
  { value: 'پشت هلال‌احمر', label: 'پشت هلال‌احمر' },
  { value: 'بازار میثم', label: 'بازار میثم' },
];

export const sonqorNeighborhoodMapCenters: Record<
  string,
  { latitude: number; longitude: number }
> = {
  'شهرک شهرداری': { latitude: 34.7735159, longitude: 47.6006899 },
};

export const propertyKinds = [
  { value: 'all', label: 'نوع ملک' },
  { value: 'آپارتمان', label: 'آپارتمان' },
  { value: 'ویلا', label: 'ویلا' },
  { value: 'پنت‌هاوس', label: 'پنت‌هاوس' },
  { value: 'خانه و کلنگی', label: 'خانه و کلنگی' },
  { value: 'زمین', label: 'زمین' },
  { value: 'مغازه و واحد تجاری', label: 'مغازه و واحد تجاری' },
  { value: 'دفترکار و اداری', label: 'دفترکار و اداری' },
  { value: 'باغ و باغ‌ویلا', label: 'باغ و باغ‌ویلا' },
  { value: 'زمین کشاورزی', label: 'زمین کشاورزی' },
];

export const dealTypes = [
  { value: 'all', label: 'نوع معامله' },
  { value: 'فروش', label: 'فروش' },
  { value: 'رهن و اجاره', label: 'رهن و اجاره' },
  { value: 'رهن کامل', label: 'رهن کامل' },
  { value: 'پیش فروش', label: 'پیش فروش' },
  { value: 'معاوضه', label: 'معاوضه' },
];

export const bedroomOptions = [
  { value: 'all', label: 'تعداد اتاق خواب' },
  { value: '1', label: '۱ خواب' },
  { value: '2', label: '۲ خواب' },
  { value: '3', label: '۳ خواب' },
  { value: '4', label: '۴ خواب' },
];

export const propertyAmenities = [
  'پارکینگ',
  'حیاط',
  'آسانسور',
  'انباری',
  'بالکن',
  'پکیج و رادیاتور',
  'انشعابات مستقل',
] as const;

export const propertyDeedTypes = [
  'تک‌برگ',
  'دفترچه‌ای',
  'قولنامه‌ای',
  'مبایعه‌نامه‌ای',
  'شورایی',
  'اوقافی',
  'تعاونی/واگذاری',
  'نامشخص',
] as const satisfies readonly PropertyDeedType[];
