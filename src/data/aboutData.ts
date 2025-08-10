export interface Stat {
  readonly id: string;
  readonly value: string;
  readonly label: string;
  readonly icon: string;
}

export const aboutData = {
  stats: [
    {
      id: 'projects',
      value: '50+',
      label: 'Projects Completed',
      icon: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-17.svg"
    },
    {
      id: 'phd-members',
      value: '2',
      label: 'PhD Team Members',
      icon: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-18.svg"
    },
    {
      id: 'experience',
      value: '5+',
      label: 'Years Experience',
      icon: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-19.svg"
    },
    {
      id: 'satisfaction',
      value: '100%',
      label: 'Client Satisfaction',
      icon: "https://c.animaapp.com/me4sdzdz3AOxFt/assets/icon-17.svg"
    }
  ] as const
} as const;
