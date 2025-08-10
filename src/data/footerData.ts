export interface FooterLink {
  readonly id: string;
  readonly label: string;
  readonly href: string;
}

export const footerData = {
  contact: {
    address: '95 Bramblebush Trail, Dayton, OH 45440',
    phone: '(321) 236-1956',
    email: 'info@AtechV.com'
  } as const,
  services: [
    { id: 'ai-automation', label: 'AI & Automation', href: '#services' },
    { id: 'web-design', label: 'Web Design', href: '#services' },
    { id: 'seo-services', label: 'SEO Services', href: '#services' },
    { id: 'data-analytics', label: 'Data Analytics', href: '#services' }
  ] as const,
  company: [
    { id: 'about', label: 'About Us', href: '#about' },
    { id: 'team', label: 'Our Team', href: '#team' },
    { id: 'blog', label: 'Blog', href: '#blog' },
    { id: 'contact', label: 'Contact', href: '#contact' }
  ] as const
} as const;
