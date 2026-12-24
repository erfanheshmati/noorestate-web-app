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
    ],
    contactLabel: 'تماس با مشاور',
    contactHref: 'tel:+989188370774',
  },
  searchTypes: [
    { id: 'buy', label: 'خرید' },
    { id: 'rent', label: 'رهن و اجاره' },
  ],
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
  statistics: [
    { value: '۱۲۸', label: 'ملک فعال' },
    { value: '۲۰', label: 'محله تحت پوشش' },
    { value: '۵', label: 'مشاور متخصص' },
  ],
  propertiesSection: {
    kicker: 'پیشنهادهای نور',
    title: 'املاک منتخب',
    description: 'از واحد آپارتمانی لوکس تا ویلایی اکازیون',
    action: 'مشاهده همه املاک',
    actionHref: '/properties',
  },
  favoriteLabel: 'افزودن به علاقه‌مندی‌ها',
  currency: 'تومان',
  properties: [
    {
      id: '1',
      title: 'آپارتمان لوکس',
      city: 'سنقر',
      neighborhood: 'شهرک شهرداری',
      price: '۱۱,۸۰۰,۰۰۰,۰۰۰',
      image:
        'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85',
      area: '۱۴۸',
      bedrooms: '۳',
      type: 'فروش',
    },
    {
      id: '2',
      title: 'ویلای مدرن',
      city: 'سنقر',
      neighborhood: 'شهرک شهرداری',
      price: '۳۲,۰۰۰,۰۰۰,۰۰۰',
      image:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85',
      area: '۳۲۰',
      bedrooms: '۴',
      type: 'فروش',
    },
    {
      id: '3',
      title: 'آپارتمان بازسازی‌شده',
      city: 'سنقر',
      neighborhood: 'شهرک شهرداری',
      price: '۸,۲۰۰,۰۰۰,۰۰۰',
      image:
        'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=85',
      area: '۱۲۰',
      bedrooms: '۲',
      type: 'رهن و اجاره',
    },
    {
      id: '4',
      title: 'آپارتمان بازسازی‌شده',
      city: 'سنقر',
      neighborhood: 'شهرک شهرداری',
      price: '۸,۲۰۰,۰۰۰,۰۰۰',
      image:
        'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=85',
      area: '۱۲۰',
      bedrooms: '۲',
      type: 'رهن و اجاره',
    },
    {
      id: '5',
      title: 'آپارتمان بازسازی‌شده',
      city: 'سنقر',
      neighborhood: 'شهرک شهرداری',
      price: '۸,۲۰۰,۰۰۰,۰۰۰',
      image:
        'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=85',
      area: '۱۲۰',
      bedrooms: '۲',
      type: 'فروش',
    },
  ],
  neighborhoodsSection: {
    kicker: 'جستجو بر اساس مکان',
    title: 'محله‌های پرطرفدار',
    description: 'برای شروع، محله مورد نظر را انتخاب کنید.',
  },
  neighborhoods: [
    { title: 'شهرک شهرداری', listings: '۱۸ آگهی', href: '/' },
    { title: 'سازمانی', listings: '۲۴ آگهی', href: '/' },
    { title: 'ارشاد', listings: '۳۲ آگهی', href: '/' },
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
      text: 'دربارهٔ قیمت، شرایط و مدارک با مشاور صحبت کنید.',
    },
    {
      icon: 'trust',
      title: 'آگهی‌های بررسی‌شده',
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
    href: 'tel:+982188800000',
  },
  footer: {
    links: [
      { label: 'خرید ملک', href: '/properties' },
      { label: 'رهن و اجاره', href: '/properties' },
    ],
    address: 'سنقر، شهرک شهرداری، خ ۱۰۴، جنب اداره ارشاد',
    phone: '۰۹۱۸ ۸۳۷ ۰۷۷۴',
    workingDays: 'شنبه تا پنجشنبه',
  },
} as const;

export type Property = (typeof homePageData.properties)[number];
