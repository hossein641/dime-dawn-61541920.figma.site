export interface BlogPost {
  readonly id: string;
  readonly title: string;
  readonly excerpt: string;
  readonly author: string;
  readonly date: string;
  readonly readTime: string;
  readonly category: string;
  readonly image: string;
}

export interface FeaturedPost extends BlogPost {
  readonly featured: true;
}

export const blogData = {
  categories: [
    'All',
    'AI & Machine Learning',
    'Automation',
    'Web Development',
    'SEO',
    'Data Analytics',
    'Digital Transformation'
  ] as const,
  featuredPost: {
    id: 'ai-revolution-2025',
    title: 'How AI is Revolutionizing Small Business Operations in 2025',
    excerpt: 'Discover the latest AI trends and practical applications that are helping small businesses across Ohio streamline operations, reduce costs, and improve customer experiences.',
    author: 'Dr. Maziyar Pouyan',
    date: 'August 5, 2025',
    readTime: '8 min read',
    category: 'AI & Machine Learning',
    image: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/3.jpg",
    featured: true
  } as const,
  posts: [
    {
      id: 'automation-guide',
      title: 'The Complete Guide to Business Process Automation',
      excerpt: 'Learn how to identify automation opportunities in your business and implement solutions that save time and reduce human error.',
      author: 'Dr. Hossein Mohammadi',
      date: 'August 3, 2025',
      readTime: '6 min read',
      category: 'Automation',
      image: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/1.jpg"
    },
    {
      id: 'seo-ohio-businesses',
      title: 'SEO Best Practices for Local Ohio Businesses',
      excerpt: 'Practical SEO strategies specifically designed for small businesses in Ohio to improve local search visibility and attract more customers.',
      author: 'AutoTech Team',
      date: 'July 28, 2025',
      readTime: '5 min read',
      category: 'SEO',
      image: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/10.jpg"
    },
    {
      id: 'responsive-websites',
      title: 'Building Responsive Websites That Convert Visitors to Customers',
      excerpt: 'Essential web design principles and conversion optimization techniques that turn your website into a powerful business tool.',
      author: 'AutoTech Team',
      date: 'July 25, 2025',
      readTime: '7 min read',
      category: 'Web Development',
      image: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/7.jpg"
    },
    {
      id: 'data-analytics-decisions',
      title: 'Data Analytics for Small Business Decision Making',
      excerpt: 'Transform your raw business data into actionable insights that drive growth and improve operational efficiency.',
      author: 'Dr. Maziyar Pouyan',
      date: 'July 20, 2025',
      readTime: '6 min read',
      category: 'Data Analytics',
      image: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/8.jpg"
    },
    {
      id: 'digital-transformation-guide',
      title: 'Digital Transformation: A Step-by-Step Guide for Ohio Businesses',
      excerpt: 'Navigate your digital transformation journey with expert guidance on technology adoption, change management, and ROI measurement.',
      author: 'Dr. Hossein Mohammadi',
      date: 'July 15, 2025',
      readTime: '9 min read',
      category: 'Digital Transformation',
      image: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/9.jpg"
    },
    {
      id: 'ml-applications',
      title: 'Machine Learning Applications Every Business Should Know',
      excerpt: 'Practical examples of how machine learning can solve real business problems, from customer service to inventory management.',
      author: 'Dr. Maziyar Pouyan',
      date: 'July 10, 2025',
      readTime: '8 min read',
      category: 'AI & Machine Learning',
      image: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/11.jpg"
    }
  ] as const
} as const;
