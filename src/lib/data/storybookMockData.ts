export const mockNavLinks = [
  {
    _key: 'e6b0627568a1',
    _type: 'link',
    href: '/',
    isButton: false,
    isExternal: false,
    label: 'Home',
    links: null,
    title: null,
  },
  {
    _key: '7aad18bc890c',
    _type: 'link',
    href: '/bloom',
    isButton: false,
    isExternal: false,
    label: 'Bloom',
    links: null,
    title: null,
  },
  {
    _key: '9dff524ecdaa',
    _type: 'link',
    href: '/pricing',
    isButton: false,
    isExternal: false,
    label: 'Pricing',
    links: null,
    title: null,
  },
  {
    _key: '906da8d5fcca',
    _type: 'dropdown',
    href: null,
    isButton: null,
    isExternal: null,
    label: null,
    links: [
      {
        _key: 'd3e5a0dbdf5f',
        href: '/about-us',
        label: 'About Us',
      },
      {
        _key: 'c8c960b78c18',
        href: '/blogs',
        label: 'Blogs',
      },
      {
        _key: '96f1fdc107d2',
        href: '/contact-us',
        label: 'Contact Us',
      },
      {
        _key: '36d787bafa10',
        href: '/faqs',
        label: 'FAQs',
      },
      {
        _key: '93f94a672fc8',
        href: '/testimonials',
        label: 'Testimonials',
      },
    ],
    title: 'Pages',
  },
];

export const mockPricingCard = {
  _id: 'asdfasdf-asdf-asdf-asdf-asdfasdfasdf',
  excerpt: 'A good starting point for everyday English practice.',
  features: [
    'Basic AI text conversations',
    '30 AI messages per month',
    'Select learning topics',
    'Basic grammar corrections',
    '10 minutes of voice practice per month',
    'Basic vocabulary flashcards',
    'Daily streak tracking',
    'XP and leveling system',
    'Saved conversation history (limited)',
    'Basic session summaries (3/month)',
  ],
  isFeatured: false,
  name: 'Free',
  price: 0,
};

export const mockLearningModeCard = {
  _id: 'b00d6193-5c08-482b-ac80-42e1172d46cf',
  body: 'Haru keeps the conversation flowing and only steps in for the mistakes that matter most.',
  excerpt: 'Only the big mistakes. No interruptions.',
  features: [
    'Corrects important mistakes only',
    'No interruptions to your flow',
    'Best for: beginners and confidence building',
  ],
  imageAlt: 'soft breeze image',
  imageUrl:
    'https://cdn.sanity.io/images/7gsg8qpu/production/20af846afcee24c03df201b3eddb8f0e59a5d00b-78x157.svg',
  name: 'gentle',
  title: 'Soft Breeze',
};

export const mockCorrectionStyleCard = {
  _id: '68cdef26-63aa-4e55-9221-dee9445021e1',
  body: 'Talk about whatever you like, such as your day, your hobbies, or your plans. Haru chats naturally with you, just like a friend would.',
  excerpt: 'Chat about anything with Haru.',
  features: [
    'Chat freely on any topic',
    'Build confidence and speaking flow',
    'Best for: warming up, daily practice, shy beginners',
  ],
  imageAlt: 'freebloom image',
  imageUrl:
    'https://cdn.sanity.io/images/7gsg8qpu/production/69eb74295e73d125672fa79b275fdb5829b51ef9-47x134.svg',
  name: 'free-conversation',
  title: 'Free Bloom',
};
