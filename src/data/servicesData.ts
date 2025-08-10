export interface Service {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly icon: string;
  readonly iconClass: string;
  readonly features: readonly string[];
}

export const servicesData: readonly Service[] = [
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning Solutions',
    description: 'Custom AI models and machine learning implementations tailored to your business needs. From predictive analytics to automated decision-making systems.',
    icon: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-9.svg",
    iconClass: "text-[oklch(0.546_0.245_262.881)] items-center bg-[oklch(0.97_0.014_254.604)] box-border flex h-[42px] justify-center outline-[oklab(0.708_0_0_/_0.5)] w-[42px] mb-3.5 rounded-[8.75px]",
    features: [
      'Custom AI Model Development',
      'Predictive Analytics',
      'Natural Language Processing',
      'Computer Vision Solutions'
    ]
  },
  {
    id: 'automation',
    title: 'Business Process Automation',
    description: 'Streamline your operations with intelligent automation solutions that reduce manual work and increase efficiency across your organization.',
    icon: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-11.svg",
    iconClass: "text-[oklch(0.627_0.194_149.214)] items-center bg-[oklch(0.982_0.018_155.826)] box-border flex h-[42px] justify-center outline-[oklab(0.708_0_0_/_0.5)] w-[42px] mb-3.5 rounded-[8.75px]",
    features: [
      'Workflow Automation',
      'Document Processing',
      'Data Integration',
      'Quality Assurance Systems'
    ]
  },
  {
    id: 'web-design',
    title: 'Professional Web Design',
    description: 'Modern, responsive websites that convert visitors into customers. Built with the latest technologies and optimized for performance.',
    icon: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-12.svg",
    iconClass: "text-[oklch(0.558_0.288_302.321)] items-center bg-[oklch(0.977_0.014_308.299)] box-border flex h-[42px] justify-center outline-[oklab(0.708_0_0_/_0.5)] w-[42px] mb-3.5 rounded-[8.75px]",
    features: [
      'Responsive Design',
      'E-commerce Solutions',
      'CMS Development',
      'Performance Optimization'
    ]
  },
  {
    id: 'seo-marketing',
    title: 'SEO & Digital Marketing',
    description: 'Boost your online visibility with data-driven SEO strategies and comprehensive digital marketing solutions.',
    icon: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-13.svg",
    iconClass: "text-[oklch(0.646_0.222_41.116)] items-center bg-[oklch(0.98_0.016_73.684)] box-border flex h-[42px] justify-center outline-[oklab(0.708_0_0_/_0.5)] w-[42px] mb-3.5 rounded-[8.75px]",
    features: [
      'Technical SEO',
      'Content Strategy',
      'Local SEO',
      'Analytics & Reporting'
    ]
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics & Intelligence',
    description: 'Transform your raw data into actionable insights with advanced analytics and business intelligence solutions.',
    icon: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-14.svg",
    iconClass: "text-[oklch(0.511_0.262_276.966)] items-center bg-[oklch(0.962_0.018_272.314)] box-border flex h-[42px] justify-center outline-[oklab(0.708_0_0_/_0.5)] w-[42px] mb-3.5 rounded-[8.75px]",
    features: [
      'Dashboard Development',
      'Reporting Automation',
      'Data Visualization',
      'Performance Metrics'
    ]
  },
  {
    id: 'digital-transformation',
    title: 'Digital Transformation Consulting',
    description: 'Strategic guidance to help your business navigate the digital landscape and implement technology solutions effectively.',
    icon: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-15.svg",
    iconClass: "text-[oklch(0.6_0.118_184.704)] items-center bg-[oklch(0.984_0.014_180.72)] box-border flex h-[42px] justify-center outline-[oklab(0.708_0_0_/_0.5)] w-[42px] mb-3.5 rounded-[8.75px]",
    features: [
      'Technology Assessment',
      'Implementation Planning',
      'Training & Support',
      'Ongoing Optimization'
    ]
  }
] as const;
