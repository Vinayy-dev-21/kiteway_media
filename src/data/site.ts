export interface NavItem {
  label: string
  id: string
}

export interface ServiceItem {
  id: string
  title: string
  copy: string
  extended: string
}

export interface ProjectItem {
  title: string
  category: string
  image: string
  copy: string
}

export interface BenefitItem {
  title: string
  copy: string
}

export interface StageItem {
  title: string
  copy: string
}

export interface QuoteItem {
  quote: string
  author: string
  company: string
}

export interface ContactDetail {
  label: string
  value: string
  isPlaceholderLink?: boolean
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Work', id: 'work' },
  { label: 'Process', id: 'process' },
  { label: 'Contact', id: 'contact' },
]

export const HERO_COPY = {
  eyebrow: 'Independent creative agency',
  tagline: 'Plan. Create. Grow.',
  headlineLines: ['WE TURN', 'CREATIVE IDEAS', 'INTO DIGITAL', 'IMPACT.'],
  description:
    'We build powerful digital experiences, meaningful brands and marketing strategies that move businesses forward.',
  primaryCta: 'LET’S BUILD SOMETHING',
  secondaryCta: 'EXPLORE OUR WORK',
  scrollLabel: 'Scroll to explore',
  modeIndex: '01',
  modeLabel: 'FLIGHT MODE',
} as const

export const MARQUEE_WORDS = [
  'Strategy',
  'Creativity',
  'Innovation',
  'Digital Growth',
  'Brand Experience',
] as const

export const SERVICES: ServiceItem[] = [
  {
    id: '1',
    title: 'Social Media Management',
    copy: 'Build your online presence with platform-native content calendars and consistent community growth.',
    extended:
      'We shape content calendars, create platform-native posts, and use audience feedback to improve what goes out next.',
  },
  {
    id: '5',
    title: 'Creative Content Production',
    copy: 'Create content that connects — including wedding content creation and travel content creation.',
    extended:
      'From concept and scripting to production and editing, we create still and moving content designed for brands, weddings, and travel.',
  },
  {
    id: '3',
    title: 'Branding & Design',
    copy: 'Build a memorable identity with distinct visual systems and logo design.',
    extended:
      'We turn positioning into a visual language, with identity systems, art direction, and guidelines that hold up in the real world.',
  },
  {
    id: '0',
    title: 'Performance Marketing',
    copy: 'Turn clicks into customers with targeted digital campaigns and measurable ROI.',
    extended:
      'From channel planning to paid campaigns and ongoing optimization, we build a clear path from first impression to action.',
  },
  {
    id: '4',
    title: 'Website & SEO',
    copy: 'Get discovered online with fast, thoughtful websites and organic search growth.',
    extended:
      'We connect UX, visual design, development, and technical SEO to build accessible sites that rank and convert across devices.',
  },
  {
    id: '2',
    title: 'Influencer Marketing',
    copy: 'Connect brands with audiences through authentic creator partnerships and campaigns.',
    extended:
      'We match your brand with the right creators, manage campaign deliverables, and track reach and engagement.',
  },
  {
    id: '5',
    title: 'Wedding Content Creation',
    copy: 'Candid, story-driven reels and behind-the-scenes wedding coverage.',
    extended:
      'We capture authentic, ready-to-share vertical video and editorial moments so every celebration lives on beautifully.',
  },
  {
    id: '3',
    title: 'Travel Content Creation',
    copy: 'Visual storytelling for destinations, hospitality, and travel brands.',
    extended:
      'From destination reels to resort and experience campaigns, we craft travel content that inspires audiences to book and explore.',
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    title: 'Redline Energy',
    category: 'Brand identity / Packaging',
    image: 'redline',
    copy: 'A high-voltage identity for a concept energy drink, built around a single slash of motion.',
  },
  {
    title: 'Form & Field',
    category: 'Web design / Development',
    image: 'form-field',
    copy: 'An editorial portfolio concept for an architecture practice. Quiet typography lets the spaces speak.',
  },
  {
    title: 'Velocity Club',
    category: 'Social / Creative advertising',
    image: 'velocity',
    copy: 'A launch campaign concept that captures the explosive energy of performance footwear.',
  },
  {
    title: 'Afterlight',
    category: 'Art direction / Video',
    image: 'afterlight',
    copy: 'A cinematic campaign concept that uses light, fabric, and movement to build a world around a single figure.',
  },
]

export const BENEFITS: BenefitItem[] = [
  {
    title: 'Strategic Thinking',
    copy: 'We start with the problem, not the deliverable. Every creative decision has a reason behind it.',
  },
  {
    title: 'Creative Excellence',
    copy: 'We make distinctive work that stays coherent from the first impression to the smallest detail.',
  },
  {
    title: 'Data-Driven Decisions',
    copy: 'We use clear signals to learn what’s working, what isn’t, and where to focus next.',
  },
  {
    title: 'Innovative Solutions',
    copy: 'We pick emerging tools and formats when they make the experience better, not just newer.',
  },
  {
    title: 'Client-Focused Approach',
    copy: 'You’ll know what we’re making, why we’re making it, and where your input matters most.',
  },
]

export const STAGES: StageItem[] = [
  {
    title: 'Plan',
    copy: 'Get to know your brand, audience, and goals. Turn what we learn into a clear strategy.',
  },
  {
    title: 'Create',
    copy: 'Develop the concepts, identities, campaigns, and digital experiences that bring it to life.',
  },
  {
    title: 'Execute',
    copy: 'Launch the work, check that everything performs as intended, and make adjustments.',
  },
  {
    title: 'Grow',
    copy: 'Measure results, refine the strategy, and build on what works.',
  },
  {
    title: 'Scale',
    copy: 'Double down on winning channels, expand reach, and compound long-term brand growth.',
  },
]

export const QUOTES: QuoteItem[] = [
  {
    quote: '“[A client quote about the creative collaboration will appear here.]”',
    author: '[Client name]',
    company: '[Company name]',
  },
  {
    quote: '“[A client quote about the website project will appear here.]”',
    author: '[Client name]',
    company: '[Company name]',
  },
  {
    quote: '“[A client quote about campaign performance will appear here.]”',
    author: '[Client name]',
    company: '[Company name]',
  },
]

export const CONTACT_DETAILS: ContactDetail[] = [
  { label: 'Email', value: '[Email address]' },
  { label: 'Phone', value: '[Phone number]' },
  { label: 'Location', value: '[City, country]' },
  { label: 'Instagram', value: '[Profile link]', isPlaceholderLink: true },
  { label: 'LinkedIn', value: '[Profile link]', isPlaceholderLink: true },
]
