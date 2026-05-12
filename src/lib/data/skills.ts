import type { SkillGroup } from '$types/skill';

export const skillGroups: SkillGroup[] = [
  {
    category: 'Frontend',
    description: 'Core web implementation skills for responsive, maintainable interfaces.',
    accent: 'electric',
    skills: [
      { name: 'HTML5', level: 90, signal: 'Semantic pages' },
      { name: 'CSS3', level: 88, signal: 'Responsive styling' },
      { name: 'JavaScript', level: 82, signal: 'UI behavior' },
      { name: 'TypeScript', level: 74, signal: 'Safer components' },
      { name: 'React', level: 76, signal: 'Component UI' },
      { name: 'Vue', level: 62, signal: 'Reactive basics' },
      { name: 'Svelte', level: 78, signal: 'SvelteKit apps' },
      { name: 'Tailwind CSS', level: 86, signal: 'Utility styling' },
      { name: 'Bootstrap', level: 72, signal: 'Quick layouts' }
    ]
  },
  {
    category: 'Tools',
    description: 'Tools used to build, version, preview, and deploy frontend projects.',
    accent: 'violet',
    skills: [
      { name: 'Git', level: 78, signal: 'Version control' },
      { name: 'GitHub', level: 80, signal: 'Repos and sharing' },
      { name: 'VS Code', level: 90, signal: 'Daily editor' },
      { name: 'Vite', level: 76, signal: 'Fast dev server' },
      { name: 'Netlify', level: 72, signal: 'Static deploys' },
      { name: 'Vercel', level: 72, signal: 'Frontend hosting' }
    ]
  },
  {
    category: 'Design/UI',
    description: 'Design-to-code skills for clean pages, clear hierarchy, and usable motion.',
    accent: 'neon',
    skills: [
      { name: 'Figma to code', level: 80, signal: 'Visual translation' },
      { name: 'Responsive design', level: 86, signal: 'Adaptive layouts' },
      { name: 'Animations', level: 74, signal: 'Purposeful motion' },
      { name: 'UI implementation', level: 88, signal: 'Clean execution' }
    ]
  },
  {
    category: 'Technical',
    description: 'Practical technical background from Electrical/Electronics Engineering Technology.',
    accent: 'gold',
    skills: [
      { name: 'Electrical installation basics', level: 68, signal: 'Field awareness' },
      { name: 'Maintenance basics', level: 66, signal: 'Diagnostics' },
      { name: 'AV tools familiarity', level: 64, signal: 'Streaming support' },
      { name: 'Systems thinking', level: 76, signal: 'Practical logic' }
    ]
  },
  {
    category: 'Printing',
    description: 'Printing-service awareness for brand materials and real-world presentation.',
    accent: 'electric',
    skills: [
      { name: 'General printing services', level: 76, signal: 'Production support' },
      { name: 'Branding', level: 72, signal: 'Visual consistency' },
      { name: 'Large format concepts', level: 66, signal: 'Scale awareness' }
    ]
  }
];
