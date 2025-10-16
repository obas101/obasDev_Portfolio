import { Project } from '@/types';

export const projects: Project[] = [
  {
    title: 'Chisquares Survey Platform',
    description: 'AI-integrated survey-building platform with real-time collaboration, advanced form validation, public datasets management, and comprehensive analytics. Features PWA offline capabilities and intelligent survey processing.',
    link: 'https://app.chisquares.com',
    image: '/projects/chisquares.png',
    tech: ['React.js', 'TypeScript', 'Tailwind CSS', 'Redux', 'WebSocket', 'AI Modules', 'PWA'],
    category: 'AI-Powered Platform',
    achievements: ['40% reduction in development time', 'AI-driven analytics', 'Real-time collaboration']
  },
  {
    title: 'The Business Hub - Sterling Bank',
    description: 'End-to-end loan application platform for unsecured business loans up to N5 million. Single-handedly built complete workflow including user registration, document upload system, and admin dashboard with real-time tracking.',
    link: 'https://thebusinesshub.ng/businessloans',
    image: '/projects/TBH.png',
    tech: ['Vue.js', 'Nuxt.js', 'Tailwind CSS', 'Node.js'],
    category: 'Financial Platform',
    achievements: ['30% load time reduction', 'Automated eligibility checks', 'Complete loan workflow']
  },
  {
    title: 'Gazelle Digital Credit App',
    description: 'Digital lending platform with credit scoring, KYC integration, and portfolio dashboards. Streamlined loan origination with secure API integrations for verification and payment gateways.',
    link: '#',
    image: '/projects/gazelle.png',
    tech: ['React.js', 'Node.js', 'MongoDB', 'GraphQL'],
    category: 'FinTech Application',
    achievements: ['Automated credit scoring', 'KYC verification', 'Secure payment integration']
  },
  {
    title: 'HealthThink Database Platform',
    description: 'Data-driven healthcare platform enabling one-time data access, on-demand consultancy, and subscription-based services. Built responsive interfaces for extensive healthcare datasets and indicators.',
    link: 'https://healththink.ehealth4.us',
    image: '/projects/healthThink.png', 
    tech: ['Vue.js', 'Nuxt.js', 'Vuex', 'Tailwind CSS'],
    category: 'Healthcare Data Platform',
    achievements: ['60% performance improvement', 'Large dataset optimization', 'Web workers integration']
  },
  {
    title: 'Full-Stack eCommerce Store',
    description: 'Complete eCommerce platform with product listings, user authentication, payment processing, and comprehensive admin dashboard. Built with modern full-stack technologies and comprehensive testing.',
    link: '#',
    image: '/projects/ecommerce.png',
    tech: ['React.js', 'Redux', 'Node.js', 'GraphQL', 'Jest'],
    category: 'E-commerce Platform',
    achievements: ['Full payment integration', 'Comprehensive testing', 'Modern UI/UX']
  }
];
