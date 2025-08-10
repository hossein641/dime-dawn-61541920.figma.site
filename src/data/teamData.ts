export interface TeamMember {
  readonly id: string;
  readonly name: string;
  readonly title: string;
  readonly degree: string;
  readonly specialization: string;
  readonly bio: string;
  readonly image: string;
  readonly skills: readonly string[];
}

export interface ExtendedTeamMember {
  readonly id: string;
  readonly title: string;
  readonly description: string;
}

export const teamData = {
  leadership: [
    {
      id: 'hossein',
      name: 'Dr. Hossein Mohammadi',
      title: 'Co-Founder & Chief Executive Officer',
      degree: 'PhD Computer Science',
      specialization: 'Distributed Systems & Automation',
      bio: 'Dr. Mohammadi focuses on business process automation and system architecture. He brings both technical expertise and business acumen to every project.',
      image: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/a4be8da82bd077579f1973b26a1155ac953bd4b2.png",
      skills: ['System Architecture', 'Process Automation', 'Cloud Computing', 'DevOps']
    },
    {
      id: 'maziyar',
      name: 'Dr. Maziyar Pouyan',
      title: 'Co-Founder & Chief Technology Officer',
      degree: 'PhD Computer Science',
      specialization: 'Machine Learning & AI Systems',
      bio: 'Dr. Pouyan specializes in developing scalable AI solutions for enterprise applications. With 8+ years of research experience, he leads our AI development initiatives.',
      image: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/1ffca384db536eeecd9b0db3980e7bf9c592e5b3.png",
      skills: ['Machine Learning', 'Deep Learning', 'Computer Vision', 'NLP']
    }
  ] as const,
  extendedTeam: [
    {
      id: 'web-dev',
      title: 'Senior Web Developer',
      description: 'Full-stack development specialist with expertise in modern web technologies and responsive design.'
    },
    {
      id: 'seo-specialist',
      title: 'SEO Specialist',
      description: 'Digital marketing expert focused on search engine optimization and content strategy.'
    },
    {
      id: 'business-analyst',
      title: 'Business Analyst',
      description: 'Process improvement specialist who bridges the gap between business needs and technical solutions.'
    }
  ] as const
} as const;
