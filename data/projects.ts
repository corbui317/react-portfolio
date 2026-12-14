export interface Project {
  title: string;
  url: string;
  description: string;
  outcome: string;
  tags: string[];
  preview?: string;
  featured?: boolean;
}

export const projects: Project[] = [
  {
    title: 'Personal Portfolio',
    url: 'https://coreybui.com',
    preview: '/logo512.png',
    description: 'Modern portfolio site built with Next.js and Tailwind CSS.',
    outcome: 'Shipped a fast, accessible site optimized for Vercel deployment.',
    tags: ['Next.js', 'React', 'TypeScript'],
  },
  {
    title: 'Decidarr',
    url: 'https://github.com/corbui317/decidarr',
    preview: '/decidarr-preview.jpg',
    featured: true,
    description: 'Movie-roulette app that selects titles from Plex libraries.',
    outcome: 'Built a self-hosted app with Plex, Tautulli, and TMDb integrations and themed slot-machine UI.',
    tags: ['Next.js 14', 'MongoDB', 'Plex'],
  },
  {
    title: 'Soleil Nail Lounge',
    url: 'https://lenail.info',
    preview: 'https://s.wordpress.com/mshots/v1/https://lenail.info?w=800&h=600',
    description: 'Business website for a local nail salon brand.',
    outcome: 'Delivered a polished responsive site focused on booking clarity.',
    tags: ['Business Site', 'Responsive', 'Brand'],
  },
  {
    title: 'Catch Me If You Can',
    url: 'https://cmiyc.coreybui.com',
    preview: '/catchmeifyoucan-preview.jpg',
    description: 'Browser-based multiplayer 3D tag game for 2 to 8 players.',
    outcome: 'Built an authoritative game server with an 8-bot load test and automatic self-hosted deploys.',
    tags: ['Three.js', 'Colyseus', 'TypeScript'],
  },
  {
    title: 'Git Recipes',
    url: 'https://recipes.coreybui.com',
    preview: '/git-recipes-preview.jpg',
    description: 'Self-hosted cookbook where recipes keep git-style version history.',
    outcome: 'Built recipe forks, version compare, cook mode and shopping lists in a single Docker container.',
    tags: ['Node.js', 'SQLite', 'Docker'],
  },
];
