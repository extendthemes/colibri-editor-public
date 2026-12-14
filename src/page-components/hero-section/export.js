import { defaultHero } from '@/page-components/hero-section/data/default-content';

export default [
  {
    name: 'hop-hero',
    templates: [
      {
        category: 'hero',
        name: 'hero',
        component: 'hop-hero',
        isPublic: true,
        value: JSON.stringify(defaultHero),
      },
    ],
  },
];
