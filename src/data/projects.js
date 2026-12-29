// appTree: shows the interactive app tree at the top, in place of a video.
export const projectsData = [
  {
    id: 'ai-dispatch',
    title: 'AI Dispatch', // working title
    subtitle: 'Running Projects with AI',
    description: `AI Dispatch is how I run my projects with Claude. Every project has its own space, so a new chat can pick up where the last one left off.

When Claude finishes a piece of work, it logs how many tokens it used. That adds up to a picture of where the effort is going, project by project. Counts are measured where possible and marked with a star where they're partly estimated.

Above is its app tree: everything Claude and I are building together, as a snapshot from the real tracker.`,
    techStack: ['Claude', 'JavaScript', 'HTML & CSS'],
    category: 'AI & Automation',
    image: '/assets/images/projects/ai-dispatch.png',
    video: null,
    appTree: true,
    links: {},
    features: [
      'One place for every project',
      'Token usage logged by project and chat',
      'Shared context, so each new chat starts informed'
    ]
  },
  {
    id: 'portfolio',
    title: 'Portfolio Website',
    subtitle: 'React.js Learning Project',
    description: `Needing a place to showcase my skills and projects as well as having long standing desire to learn React.js, I decided to create this portfolio website.

I started by following some YouTube tutorials to get the basics down, but quickly moved on to implementing my own designs and features. The process taught me about component architecture, state management, routing, and the React ecosystem.

This project evolved significantly from its initial design, incorporating SCSS for styling and various React best practices I learned along the way.`,
    techStack: ['React', 'SCSS', 'EmailJS'],
    category: 'Web Development',
    image: '/assets/images/projects/portfolio-screenshot.png',
    video: null,
    links: {
      github: 'https://github.com/KatherineRaine/prompt-portfolio',
      live: null,
      demo: null
    },
    features: [
      'Responsive single-page application',
      'Smooth scroll navigation',
      'Rotary dial for browsing skills',
      'Contact form with EmailJS integration'
    ]
  },
  {
    id: 'spare-vr',
    title: 'Spare VR Escape Room',
    subtitle: 'Virtual Reality Game',
    description: `After 16+ months of working with Unity (both professionally and personally), I wanted to challenge myself by creating a VR game. The result is Spare, a VR escape room experience.

The project focuses on creating flexible and reusable prefabs and scripts that could be easily adapted for different puzzles and interactions. I learned the XR Interaction Toolkit from scratch, implementing features like hand tracking, continuous movement locomotion, and interaction mapping for both 3D objects and UI elements.

Future additions I'm planning include idle audio for atmosphere, haptic feedback for more immersive interactions, and improved attach points for object manipulation.`,
    techStack: ['Unity', 'C#', 'XR Interaction Toolkit', 'VR'],
    category: 'Game Development',
    image: '/assets/images/projects/spare-poster.jpg',
    video: '/assets/videos/spare-trailer.mp4',
    links: {
      github: 'https://github.com/KatherineRaine/spare-vr-escape-room',
      live: null,
      demo: 'https://youtu.be/pEmCKvVpdVo',
      download: null // TODO: Spare.zip isn't in the repo
    },
    features: [
      'Full VR escape room experience',
      'XR Interaction Toolkit integration',
      'Hand tracking and continuous movement',
      'Interactive 3D objects and UI',
      'Reusable puzzle framework'
    ]
  },
  {
    id: 'dungeon-gen',
    title: 'Dungeon Generator',
    subtitle: 'Procedural Generation Algorithm',
    description: `This was my first major project, created in 2020 as I was learning about algorithms and data structures in Java. The generator creates unique dungeon layouts using several algorithmic techniques.

The process uses recursive space partitioning to divide a large area into smaller rooms, random point placement within those rooms, rectangle generation to define room boundaries, and Prim's minimum spanning tree algorithm to connect all rooms with corridors.

This project really solidified my understanding of data structures and algorithms. I focused heavily on edge cases and writing clean, maintainable code. It was also my first experience with Java Swing for the graphical visualization.`,
    techStack: ['Java', 'Swing', 'Algorithms', 'Data Structures'],
    category: 'Algorithms',
    image: '/assets/images/projects/dungeon-gen-poster.jpg',
    video: '/assets/videos/dungeon-gen.mp4',
    links: {
      github: 'https://github.com/KatherineRaine/Dungeon-Generator',
      live: null,
      demo: null
    },
    features: [
      'Recursive space partitioning',
      'Prim\'s MST algorithm for corridors',
      'Randomized room generation',
      'Visual representation with Java Swing',
      'Edge case handling'
    ]
  }
];
