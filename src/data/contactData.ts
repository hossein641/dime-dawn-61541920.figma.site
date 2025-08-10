export interface ServiceOption {
  readonly value: string;
  readonly label: string;
}

export interface ContactInfo {
  readonly id: string;
  readonly icon: string;
  readonly value: string;
  readonly description: string;
}

export const contactData = {
  serviceOptions: [
    { value: 'ai-automation', label: 'AI & Automation Solutions' },
    { value: 'web-development', label: 'Web Design & Development' },
    { value: 'seo-marketing', label: 'SEO & Digital Marketing' },
    { value: 'data-analytics', label: 'Data Analytics' },
    { value: 'digital-transformation', label: 'Digital Transformation Consulting' },
    { value: 'multiple', label: 'Multiple Services' }
  ] as const,
  location: {
    company: 'AutoTech Venture',
    address: '95 Bramblebush Trail',
    city: 'Dayton, Ohio 45440',
    country: 'United States'
  } as const,
  contactInfo: [
    {
      id: 'phone',
      icon: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-29.svg",
      value: '(321) 236-1956',
      description: 'Call for immediate assistance'
    },
    {
      id: 'email',
      icon: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-30.svg",
      value: 'info@AtechV.com',
      description: "We'll respond within 24 hours"
    },
    {
      id: 'hours',
      icon: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-31.svg",
      value: 'Business Hours',
      description: 'Mon-Fri: 9:00 AM - 6:00 PM EST'
    }
  ] as const
} as const;
