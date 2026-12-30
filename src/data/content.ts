/**
 * CENTRALIZED PORTFOLIO CONTENT
 * ---------------------------------------------------------------------------
 * Edit this single file to update your personal info, contact details,
 * experience timeline, skills, tools, beyond-design stack, and CV path.
 * Project case studies live in `src/data/projects.ts`.
 */

export const SITE_META = {
  brandMark: 'AJ',
  fullName: 'Avish Jain',
  role: 'UI/UX Designer',
  location: 'Nagpur, India',
  coordinates: '21.1458° N, 79.0882° E',
  availability: 'Open to work / Freelance',
  languages: ['Hindi', 'English'],
  cvPath: 'resume/Avish-Jain-CV.pdf',
  cvFileName: 'Avish-Jain-CV.pdf',
  portraitPath: 'images/profile/avish-portrait.jpg',
  footerLine: 'Designed with curiosity by Avish Jain.',
  copyrightName: 'Avish Jain',
} as const;

export const CONTACT = {
  email: 'avishjain2966@gmail.com',
  location: 'Nagpur, India',
  socials: {
    linkedin: {
      label: 'LinkedIn',
      handle: 'in/avishjain2966',
      url: 'https://www.linkedin.com/in/avishjain2966',
    },
    behance: {
      label: 'Behance',
      // Replace with your exact Behance profile URL when ready.
      // Currently links to your live Adobe Portfolio from your CV so there are no broken links.
      handle: 'avishjain.myportfolio.com',
      url: 'https://avishjain.myportfolio.com',
      note: 'Adobe Portfolio · Swap to Behance URL in src/data/content.ts',
    },
    github: {
      label: 'GitHub',
      handle: 'github.com/mclwnd-glitch',
      url: 'https://github.com/mclwnd-glitch',
    },
  },
} as const;

export const HERO_CONTENT = {
  eyebrow: "Hey, I'm Avish Jain.",
  headlineLines: ['I design', 'digital', 'experiences.'],
  highlightedWord: 'experiences',
  supportingText:
    "I'm a UI/UX designer who enjoys figuring out why people struggle with everyday digital experiences and finding simpler ways to make them work.",
  primaryCta: 'Explore My Work',
  secondaryCta: 'Download CV',
  locationLabel: 'Based in India',
} as const;

export const ABOUT_PREVIEW = {
  heading: 'A little about me.',
  body: "I'm Avish, a UI/UX design student at Symbiosis Institute of Design, Nagpur. I'm naturally curious about how people think, what frustrates them and how design can make things a little easier. Outside of designing screens, you'll probably find me working on college events, exploring something new or trying to make someone laugh.",
  cta: 'More About Me',
  tags: [
    {
      label: 'UI Design',
      note: 'Visual hierarchy, crisp type scales & calm dark-first systems.',
    },
    {
      label: 'UX Research',
      note: 'Asking honest questions before opening Figma.',
    },
    {
      label: 'Interaction Design',
      note: 'Micro-feedback that clarifies state instead of decorating it.',
    },
    {
      label: 'Prototyping',
      note: 'Clickable flows that make ideas testable early.',
    },
    {
      label: 'Visual Design',
      note: 'Editorial balance, composition & restrained color.',
    },
    {
      label: 'Creative Direction',
      note: 'Cohesive storytelling across screens, events & identity.',
    },
  ],
} as const;

export const ABOUT_PAGE = {
  heading: "Hey, I'm Avish.",
  paragraphs: [
    "I'm someone who asks a lot of questions, gets excited about random ideas and genuinely enjoys making people laugh. Design gives me a place to bring that curiosity into my work. I like understanding people, breaking down complicated problems and creating experiences that feel natural to use.",
    "I'm currently studying UI/UX design at Symbiosis Institute of Design, Nagpur. Alongside academics, leading the PR team has given me a chance to work with different people, manage creative projects and understand how much communication matters in bringing an idea to life.",
  ],
  whatIDo: [
    {
      number: '01',
      title: 'User Experience Design',
      description:
        'Structuring flows, information architecture, and interface logic around how people actually think and move through a task — removing unnecessary friction before polishing pixels.',
      deliverables: ['User Flows', 'Information Architecture', 'Wireframing', 'Usability Analysis'],
    },
    {
      number: '02',
      title: 'User Interface Design',
      description:
        'Translating product intent into calm, high-contrast, accessible visual systems built on expressive typography, disciplined grids, and purposeful spacing.',
      deliverables: ['Design Systems', 'Responsive Layouts', 'Component Libraries', 'Dark & Light UI'],
    },
    {
      number: '03',
      title: 'User Research',
      description:
        'Analyzing, documenting, and framing everyday usability problems through observation, interviews, persona development, and task-level performance reviews.',
      deliverables: ['User Interviews', 'Persona Development', 'Problem Framing', 'Heuristic Audits'],
    },
    {
      number: '04',
      title: 'Interaction Design',
      description:
        'Designing motion, state transitions, and subtle feedback loops so interfaces feel responsive, predictable, and genuinely alive without getting in the way.',
      deliverables: ['Microinteractions', 'State Mapping', 'Transition Timing', 'Gesture Logic'],
    },
    {
      number: '05',
      title: 'Prototyping',
      description:
        'Turning rough sketches and screen flows into interactive Figma and code prototypes to quickly validate assumptions, share concepts, and spot edge cases.',
      deliverables: ['Interactive Figma Flows', 'Low-Fi Clickables', 'Spatial Mockups', 'Code Concepts'],
    },
    {
      number: '06',
      title: 'Visual Communication',
      description:
        'Crafting cohesive visual identities, event sites, and campaign assets across digital and campus spaces — connecting clarity with personality.',
      deliverables: ['Event Identity', 'Editorial Posters', 'Websites for Events', 'Pre/Post Campaign Assets'],
    },
  ],
  tools: [
    { name: 'Figma', category: 'Interface & Prototyping', code: 'Fg' },
    { name: 'Adobe Illustrator', category: 'Vector & Identity', code: 'Ai' },
    { name: 'Adobe Photoshop', category: 'Imaging & Compositing', code: 'Ps' },
    { name: 'Blender', category: '3D & Spatial Forms', code: 'Bl' },
    { name: 'Canva', category: 'Rapid Layout', code: 'Cv' },
    { name: 'HTML', category: 'Semantic Structure', code: '<>' },
    { name: 'CSS', category: 'Layout & Motion', code: '{}' },
  ],
  // Sourced strictly from uploaded CV — keep dates/items editable here.
  timeline: [
    {
      period: 'July 2026 — Present',
      role: 'PR and Social Media Head',
      organization: 'Student Representative Council · SID Nagpur',
      type: 'Leadership',
      details: [
        'Created live websites for college events.',
        'Maintained pre- and post-event communication and visual content.',
        'Coordinated across teams to keep event messaging cohesive.',
      ],
    },
    {
      period: 'June 2026 — July 2026',
      role: 'UI/UX Design Internship',
      organization: 'The Entrepreneurship Network',
      type: 'Experience',
      details: [
        'Worked on interface analysis, user-flow mapping, and usability challenges.',
        'Collaborated on wireframes, prototypes, and visual refinements.',
      ],
    },
    {
      period: '4-Year Program · Ongoing',
      role: 'Bachelor of Design — UI/UX Design',
      organization: 'Symbiosis Institute of Design, Nagpur',
      type: 'Education',
      details: [
        'Focused on interface design, user research, visual design, and human-centered problem solving.',
        'Built academic and self-initiated projects spanning mobile, web, branding, and spatial UI.',
      ],
    },
    {
      period: 'May 2024',
      role: 'Senior Secondary (10+2), CBSE',
      organization: 'First Step Senior Secondary School, Chhindwara, MP',
      type: 'Education',
      details: ['Completed higher secondary schooling prior to joining SID Nagpur.'],
    },
    {
      period: 'May 2022',
      role: 'Secondary (10th), CBSE',
      organization: 'First Step Senior Secondary School, Chhindwara, MP',
      type: 'Education',
      details: ['Foundation years in Chhindwara, Madhya Pradesh.'],
    },
  ],
  beyondDesign: {
    heading: 'Beyond Design.',
    subtitle:
      'Drag the stack around or click through — a small glimpse of what keeps my head full of ideas outside Figma.',
    cards: [
      {
        id: 'cars',
        title: 'Cars',
        caption: 'Silhouette obsession, tail-light design, and cockpit ergonomics.',
        image: 'images/personal/beyond-cars.jpg',
        tag: '01 / MACHINES',
        rotate: -5,
        note: 'Great dashboards teach restraint.',
      },
      {
        id: 'college-events',
        title: 'College Events',
        caption: 'Late-night stage checks, live sites, and bringing campus stories to life.',
        image: '',
        tag: '02 / CAMPUS',
        rotate: 4,
        note: 'PR Head energy.',
      },
      {
        id: 'photography',
        title: 'Photography',
        caption: 'Chasing harsh shadows, quiet geometry, and unscripted light.',
        image: '',
        tag: '03 / FRAMES',
        rotate: -3,
        note: 'Sharpens my eye for framing.',
      },
      {
        id: 'tech',
        title: 'Exploring Technology',
        caption: 'Tinkering with tools, spatial concepts, and how software feels to hold.',
        image: '',
        tag: '04 / TOOLS',
        rotate: 6,
        note: 'Always curious how it works.',
      },
      {
        id: 'moments',
        title: 'Everyday Moments',
        caption: 'Monsoon evenings, chai breaks, and small observations that turn into ideas.',
        image: '',
        tag: '05 / PAUSE',
        rotate: -2,
        note: 'Best UX insights start here.',
      },
    ],
  },
  contactHeading: "Let's make something interesting.",
} as const;

export const DESIGNER_MODE_TOKENS = {
  colors: [
    { name: 'bg-primary', hex: '#0B0B0B', usage: 'Canvas background' },
    { name: 'bg-secondary', hex: '#141414', usage: 'Alternating sections' },
    { name: 'surface', hex: '#1B1B1B', usage: 'Elevated planes' },
    { name: 'ink-primary', hex: '#F5F5F5', usage: 'Headlines & primary copy' },
    { name: 'ink-muted', hex: '#999999', usage: 'Supporting & meta labels' },
    { name: 'accent-orange', hex: '#FF632B', usage: 'Interactive signals only' },
    { name: 'border', hex: '#292929', usage: 'Hairline dividers' },
  ],
  typeScale: [
    { role: 'Hero Display', family: 'Space Grotesk', size: 'clamp(3.6rem, 9.5vw, 9.2rem)', tracking: '-0.045em' },
    { role: 'Section Heading', family: 'Space Grotesk', size: 'clamp(2.4rem, 5.2vw, 4.75rem)', tracking: '-0.035em' },
    { role: 'Italic Accent', family: 'Instrument Serif', size: '1.06em', tracking: '-0.015em' },
    { role: 'Body Copy', family: 'Inter', size: '16px–18px', tracking: '0em' },
    { role: 'Tech Labels', family: 'IBM Plex Mono', size: '11px–12px', tracking: '0.08em' },
  ],
} as const;
