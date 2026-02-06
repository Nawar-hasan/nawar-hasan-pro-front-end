export interface Product {
  id: string;
  title: { en: string; ar: string };
  category: 'books' | 'codes' | 'apps' | 'profit-projects';
  price: number;
  currency: string;
  short_description: { en: string; ar: string };
  long_description: { en: string; ar: string };
  features: string[];
  platform: string[];
  license: string[];
  rating: number;
  reviews_count: number;
  files_included: string[];
  demo_url?: string;
  images: string[];
  tags: string[];
  seller: {
    id: string;
    name: string;
    response_time: string;
    rating: number;
  };
  support_options: {
    id: string;
    title: { en: string; ar: string };
    price: number;
  }[];
  purchased: boolean;
  featured: boolean;
}

export const mockProducts: Product[] = [
  {
    id: 'app-001',
    title: { en: 'E-Commerce Mobile App', ar: 'تطبيق متجر إلكتروني' },
    category: 'apps',
    price: 79.99,
    currency: 'USD',
    short_description: { 
      en: 'Flutter e-commerce template with admin panel', 
      ar: 'قالب متجر إلكتروني بـ Flutter مع لوحة إدارة' 
    },
    long_description: {
      en: 'Complete e-commerce mobile application built with Flutter. Includes user authentication, product catalog, shopping cart, payment integration, order management, and a full-featured admin panel. Ready to customize and deploy.',
      ar: 'تطبيق متجر إلكتروني متكامل مبني بـ Flutter. يتضمن مصادقة المستخدم، كتالوج المنتجات، سلة التسوق، تكامل الدفع، إدارة الطلبات، ولوحة إدارة كاملة المميزات. جاهز للتخصيص والنشر.'
    },
    features: ['Full source code', 'Admin panel', 'Payment integration demo', 'Multi-language support', 'Push notifications'],
    platform: ['Android', 'iOS'],
    license: ['Single-use', 'Developer'],
    rating: 4.7,
    reviews_count: 23,
    files_included: ['source.zip', 'README.md', 'demo.apk', 'documentation.pdf'],
    demo_url: 'https://example.com/demo',
    images: ['https://images.unsplash.com/photo-1556742502-ec7c0e9f34b1?w=800', 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800'],
    tags: ['Flutter', 'E-commerce', 'Mobile App', 'Android', 'iOS'],
    seller: {
      id: 'seller-01',
      name: 'EliteDev',
      response_time: '24h',
      rating: 4.8
    },
    support_options: [
      { id: 'install', title: { en: 'Installation Service', ar: 'خدمة التركيب' }, price: 30 },
      { id: 'customize', title: { en: 'Customization (5h)', ar: 'تخصيص (5 ساعات)' }, price: 150 },
      { id: 'support', title: { en: 'Monthly Support', ar: 'دعم شهري' }, price: 50 }
    ],
    purchased: false,
    featured: true
  },
  {
    id: 'book-001',
    title: { en: 'Modern React Development Guide', ar: 'دليل تطوير React الحديث' },
    category: 'books',
    price: 29.99,
    currency: 'USD',
    short_description: { 
      en: 'Comprehensive guide to React 18+ with Next.js', 
      ar: 'دليل شامل لـ React 18+ مع Next.js' 
    },
    long_description: {
      en: 'Master modern React development with this comprehensive 400-page guide. Covers React 18, Next.js 15, Server Components, Suspense, and advanced patterns. Includes practical projects and real-world examples.',
      ar: 'أتقن تطوير React الحديث مع هذا الدليل الشامل بـ 400 صفحة. يغطي React 18، Next.js 15، مكونات الخادم، Suspense، والأنماط المتقدمة. يتضمن مشاريع عملية وأمثلة واقعية.'
    },
    features: ['400+ pages', 'Code examples', 'Project files', 'Lifetime updates', 'PDF + ePub'],
    platform: ['Web'],
    license: ['Personal'],
    rating: 4.9,
    reviews_count: 156,
    files_included: ['book.pdf', 'book.epub', 'code-examples.zip'],
    images: ['https://images.unsplash.com/photo-1516116216624-53e697fedbea?w=800', 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800'],
    tags: ['React', 'Next.js', 'JavaScript', 'Web Development', 'eBook'],
    seller: {
      id: 'seller-02',
      name: 'TechPublisher',
      response_time: '12h',
      rating: 4.9
    },
    support_options: [],
    purchased: false,
    featured: true
  },
  {
    id: 'code-001',
    title: { en: 'Admin Dashboard Template', ar: 'قالب لوحة تحكم إدارية' },
    category: 'codes',
    price: 49.99,
    currency: 'USD',
    short_description: { 
      en: 'Next.js admin dashboard with 50+ components', 
      ar: 'لوحة تحكم إدارية بـ Next.js مع 50+ مكون' 
    },
    long_description: {
      en: 'Professional admin dashboard built with Next.js 15, TypeScript, and Tailwind CSS. Includes 50+ pre-built components, dark mode, charts, tables, forms, and authentication pages. Fully responsive and customizable.',
      ar: 'لوحة تحكم إدارية احترافية مبنية بـ Next.js 15، TypeScript، و Tailwind CSS. تتضمن 50+ مكون جاهز، الوضع الداكن، الرسوم البيانية، الجداول، النماذج، وصفحات المصادقة. متجاوبة بالكامل وقابلة للتخصيص.'
    },
    features: ['50+ components', 'Dark mode', 'Charts & graphs', 'Authentication', 'TypeScript'],
    platform: ['Web'],
    license: ['Single-use', 'Developer', 'Extended'],
    rating: 4.6,
    reviews_count: 89,
    files_included: ['source-code.zip', 'documentation.md', 'figma-file.fig'],
    demo_url: 'https://example.com/admin-demo',
    images: ['https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800', 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800'],
    tags: ['Next.js', 'Dashboard', 'Admin', 'TypeScript', 'Tailwind'],
    seller: {
      id: 'seller-01',
      name: 'EliteDev',
      response_time: '24h',
      rating: 4.8
    },
    support_options: [
      { id: 'install', title: { en: 'Installation Service', ar: 'خدمة التركيب' }, price: 25 },
      { id: 'customize', title: { en: 'Customization (3h)', ar: 'تخصيص (3 ساعات)' }, price: 90 }
    ],
    purchased: false,
    featured: false
  },
  {
    id: 'profit-001',
    title: { en: 'Affiliate Marketing System', ar: 'نظام تسويق بالعمولة' },
    category: 'profit-projects',
    price: 199.99,
    currency: 'USD',
    short_description: { 
      en: 'Complete affiliate marketing platform', 
      ar: 'منصة تسويق بالعمولة متكاملة' 
    },
    long_description: {
      en: 'Full-stack affiliate marketing system with dashboard, link tracking, commission calculation, payment automation, and analytics. Built with Next.js, PostgreSQL, and Stripe integration. Start your affiliate business today.',
      ar: 'نظام تسويق بالعمولة متكامل مع لوحة تحكم، تتبع الروابط، حساب العمولات، أتمتة الدفع، والتحليلات. مبني بـ Next.js، PostgreSQL، وتكامل Stripe. ابدأ عملك في التسويق بالعمولة اليوم.'
    },
    features: ['Full source code', 'Dashboard', 'Payment automation', 'Analytics', 'Email notifications'],
    platform: ['Web'],
    license: ['Extended'],
    rating: 4.8,
    reviews_count: 34,
    files_included: ['full-source.zip', 'database-schema.sql', 'setup-guide.pdf', 'api-docs.md'],
    demo_url: 'https://example.com/affiliate-demo',
    images: ['https://images.unsplash.com/photo-1579621970563-ebec7560ff3e?w=800', 'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=800'],
    tags: ['Affiliate', 'Marketing', 'SaaS', 'Profit', 'Full-stack'],
    seller: {
      id: 'seller-03',
      name: 'ProfitBuilder',
      response_time: '48h',
      rating: 4.7
    },
    support_options: [
      { id: 'install', title: { en: 'Installation + Setup', ar: 'التركيب + الإعداد' }, price: 100 },
      { id: 'customize', title: { en: 'Full Customization', ar: 'تخصيص كامل' }, price: 500 },
      { id: 'support', title: { en: '3-Month Support', ar: 'دعم 3 أشهر' }, price: 150 }
    ],
    purchased: false,
    featured: true
  },
  {
    id: 'app-002',
    title: { en: 'Social Media App Template', ar: 'قالب تطبيق تواصل اجتماعي' },
    category: 'apps',
    price: 149.99,
    currency: 'USD',
    short_description: { 
      en: 'React Native social app with real-time features', 
      ar: 'تطبيق تواصل اجتماعي بـ React Native مع مميزات فورية' 
    },
    long_description: {
      en: 'Complete social media application with posts, stories, chat, notifications, and user profiles. Built with React Native and Firebase. Includes real-time messaging and media upload features.',
      ar: 'تطبيق تواصل اجتماعي متكامل مع المنشورات، القصص، الدردشة، الإشعارات، وملفات المستخدمين. مبني بـ React Native و Firebase. يتضمن المراسلة الفورية ورفع الوسائط.'
    },
    features: ['Real-time chat', 'Stories feature', 'Media upload', 'Push notifications', 'User authentication'],
    platform: ['Android', 'iOS'],
    license: ['Developer'],
    rating: 4.5,
    reviews_count: 67,
    files_included: ['source.zip', 'firebase-config.json', 'setup-guide.pdf'],
    demo_url: 'https://example.com/social-demo',
    images: ['https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800', 'https://images.unsplash.com/photo-1563986768609-322da13575f3?w=800'],
    tags: ['React Native', 'Social Media', 'Firebase', 'Mobile'],
    seller: {
      id: 'seller-01',
      name: 'EliteDev',
      response_time: '24h',
      rating: 4.8
    },
    support_options: [
      { id: 'install', title: { en: 'Installation Service', ar: 'خدمة التركيب' }, price: 50 },
      { id: 'customize', title: { en: 'Customization (8h)', ar: 'تخصيص (8 ساعات)' }, price: 240 }
    ],
    purchased: false,
    featured: false
  },
  {
    id: 'book-002',
    title: { en: 'AI & Machine Learning Handbook', ar: 'كتاب الذكاء الاصطناعي والتعلم الآلي' },
    category: 'books',
    price: 39.99,
    currency: 'USD',
    short_description: { 
      en: 'Practical guide to AI development with Python', 
      ar: 'دليل عملي لتطوير الذكاء الاصطناعي بـ Python' 
    },
    long_description: {
      en: 'Learn AI and machine learning from scratch with this practical handbook. Covers neural networks, deep learning, computer vision, and NLP. Includes Python code examples and Jupyter notebooks.',
      ar: 'تعلم الذكاء الاصطناعي والتعلم الآلي من الصفر مع هذا الكتاب العملي. يغطي الشبكات العصبية، التعلم العميق، رؤية الحاسوب، ومعالجة اللغة الطبيعية. يتضمن أمثلة كود Python ودفاتر Jupyter.'
    },
    features: ['500+ pages', 'Python examples', 'Jupyter notebooks', 'Datasets included', 'Video tutorials'],
    platform: ['Web'],
    license: ['Personal'],
    rating: 4.8,
    reviews_count: 203,
    files_included: ['book.pdf', 'notebooks.zip', 'datasets.zip', 'videos.zip'],
    images: ['https://images.unsplash.com/photo-1555255707-c07966088b7b?w=800', 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800'],
    tags: ['AI', 'Machine Learning', 'Python', 'Deep Learning', 'eBook'],
    seller: {
      id: 'seller-02',
      name: 'TechPublisher',
      response_time: '12h',
      rating: 4.9
    },
    support_options: [],
    purchased: false,
    featured: false
  }
];

export const categories = [
  {
    id: 'books',
    title: { en: 'Digital Books', ar: 'الكتب الرقمية' },
    description: { en: 'Professional e-books and technical guides', ar: 'كتب إلكترونية وأدلة تقنية احترافية' },
    icon: '📚',
    color: 'from-amber-500 to-yellow-600'
  },
  {
    id: 'codes',
    title: { en: 'Source Codes', ar: 'الأكواد الجاهزة' },
    description: { en: 'Ready-made code and scripts', ar: 'أكواد وسكريبتات جاهزة للاستخدام' },
    icon: '💻',
    color: 'from-blue-500 to-cyan-600'
  },
  {
    id: 'apps',
    title: { en: 'Ready Applications', ar: 'التطبيقات الجاهزة' },
    description: { en: 'Customizable mobile and web apps', ar: 'تطبيقات ويب وموبايل قابلة للتخصيص' },
    icon: '📱',
    color: 'from-purple-500 to-pink-600'
  },
  {
    id: 'profit-projects',
    title: { en: 'Profit Projects', ar: 'مشاريع الربح' },
    description: { en: 'Complete income-generating systems', ar: 'أنظمة كاملة لتوليد الدخل' },
    icon: '💰',
    color: 'from-green-500 to-emerald-600'
  }
];
