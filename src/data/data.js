export const navLinks = [
  { label: 'Features', href: '#features' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'Customers', href: '#testimonials' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Faq', href: '#faq' }
]

export const brands = [
  { name: 'Acme', src: '/src/assets/logos/acme.svg' },
  { name: 'Linearify', src: '/src/assets/logos/linear.svg' },
  { name: 'PulseScale', src: '/src/assets/logos/pulse.svg' },
  { name: 'NovaSphere', src: '/src/assets/logos/novasphere.svg' },
  { name: 'CloudForge', src: '/src/assets/logos/cloudforge.svg' },
  { name: 'DevMatrix', src: '/src/assets/logos/devmatrix.svg' }
]

export const featuredData = [
  {
    id: '01',
    code: '01 / AUTOMATIONS',
    icon: '/src/assets/icons/sparkles.svg',
    title: 'AI-Driven Sprints',
    description: 'Auto-generate PR summaries, triage incoming bug tickets, and balance developer capacity with natural language prompts.'
  },
  {
    id: '02',
    code: '02 / CANVAS',
    icon: '/src/assets/icons/zap.svg',
    title: 'Real-time Architecture Canvas',
    description: 'Co-design system architectures, map dependencies, and link live GitHub repositories directly into visual planning boards.'
  },
  {
    id: '03',
    code: '03 / ANALYTICS',
    icon: '/src/assets/icons/sparkles.svg',
    title: 'Predictive Cycle Time',
    description: 'Machine learning forecasts on deployment bottlenecks, PR review lag times, and sprint velocity trends.'
  },
  {
    id: '04',
    code: '04 / COMPLIANCE',
    icon: '/src/assets/icons/shield.svg',
    title: 'SOC2 Type II Security',
    description: 'End-to-end 256-bit encryption, role-based access control, custom SAML SSO, and complete audit logging by default.'
  },
  {
    id: '05',
    code: '05 / ECOSYSTEM',
    icon: '/src/assets/icons/shield.svg',
    title: '100+ Integrations',
    description: 'Bi-directional webhooks and sync with GitHub, GitLab, Jira, Figma, Linear, Slack, Notion, and Datadog.'
  },
  {
    id: '06',
    code: '06 / PIPELINES',
    icon: '/src/assets/icons/zap.svg',
    title: 'Serverless CI/CD Triggers',
    description: 'Instant execution of build, test, and release gates across isolated edge environments with zero cold starts.'
  }
]

export const matricsData = [
  {
    stat: '99.99%',
    label: 'UPTIME SLA',
    description: 'Enterprise grade availability'
  },
  {
    stat: '250K+',
    label: 'DEVELOPERS',
    description: 'Building across 140+ countries'
  },
  {
    stat: '15M+',
    label: 'BUILDS / MO',
    description: 'Automated with zero failures'
  },
  {
    stat: '4.9 / 5',
    label: 'SATISFACTION',
    description: 'From over 3,000+ verified teams'
  }
]

export const testimonialData = [
  {
    quote: '"NexusFlow transformed our sprint cycles. The automatic PR summaries and real-time canvas eliminated 40% of our daily sync overhead."',
    name: 'Sarah Chen',
    role: 'VP Eng @ CloudNova',
    avatar: '/src/assets/images/avatar-1.svg'
  },
  {
    quote: '"We migrated 60+ engineers from fragmented legacy tools to NexusFlow in one afternoon. The developer experience is world-class."',
    name: 'Marcus Vance',
    role: 'CTO @ HyperScale',
    avatar: '/src/assets/images/avatar-2.svg'
  },
  {
    quote: '"The edge preview pipelines and branch triggers feel magical. NexusFlow makes shipping software as fast as thinking about it."',
    name: 'Elena Rostova',
    role: 'Lead Architect @ Pulse',
    avatar: '/src/assets/images/avatar-3.svg'
  }
]

export const PricingPlans = [
  {
    name: 'Hobby',
    description: 'For individual builders and personal projects',
    priceMonthly: '$0',
    priceAnnual: '$0',
    unit: '/ month',
    featured: false,
    ctaText: 'Start Free',
    ctaLink: '#deploy',
    features: [
      'Up to 3 Projects',
      'Unlimited Kanban Boards',
      'Standard GitHub Sync',
      'Community Support'
    ]
  },
  {
    name: 'Pro',
    description: 'For fast-moving engineering teams and scaleups',
    priceMonthly: '$20',
    priceAnnual: '$16',
    unit: '/ user / month',
    featured: true,
    popularBadge: 'POPULAR',
    ctaText: 'Upgrade to Pro',
    ctaLink: '#deploy',
    features: [
      'Unlimited Projects & Sprints',
      '10,000 AI Agent Executions / mo',
      'Predictive Sprint Analytics',
      'Full Ecosystem Integrations',
      'Priority 24/7 SLA Support'
    ]
  },
  {
    name: 'Enterprise',
    description: 'For mission-critical compliance & security',
    priceMonthly: 'Custom',
    priceAnnual: 'Custom',
    unit: '',
    featured: false,
    ctaText: 'Contact Sales',
    ctaLink: '#contact',
    features: [
      'Dedicated SAML SSO & SCIM',
      'Custom Data Residency',
      '99.99% Uptime Guarantee SLA',
      'Dedicated Technical Architect'
    ]
  }
]

export const faqData = [
  {
    id: 1,
    question: 'How does the 14-day free trial work?',
    answer: 'You get complete access to all Pro tier capabilities for 14 days without inputting credit card details. When your trial completes, you can choose to remain on Pro or continue on the free Hobby tier.'
  },
  {
    id: 2,
    question: 'Can I change or cancel my plan at any time?',
    answer: 'Yes. Subscriptions can be upgraded, downgraded, or canceled directly from your workspace dashboard anytime without long-term commitments.'
  },
  {
    id: 3,
    question: 'What developer tools and integrations are supported?',
    answer: 'We provide native two-way sync for GitHub, GitLab, Jira, Figma, Linear, Slack, Notion, and customizable webhooks via our standard REST API.'
  },
  {
    id: 4,
    question: 'How is our source code and private data protected?',
    answer: 'We are SOC2 Type II certified. All customer code and repository data are encrypted at rest with AES-256 and in transit with TLS 1.3. We never train public foundation models on private customer repositories.'
  }
]

export const footerColumns = [
  {
    title: 'Product',
    links: [
      { label: 'AI Sprints', href: '#features' },
      { label: 'Edge Previews', href: '#features' },
      { label: 'Architecture Canvas', href: '#features' },
      { label: 'Pricing', href: '#pricing' }
    ]
  },
  {
    title: 'Solutions',
    links: [
      { label: 'Engineering Squads', href: '#solutions' },
      { label: 'Startups & Scaleups', href: '#solutions' },
      { label: 'Enterprise Security', href: '#solutions' },
      { label: 'Remote Teams', href: '#solutions' }
    ]
  },
  {
    title: 'Company',
    links: [
      { label: 'About Us', href: '#about' },
      { label: 'Careers', href: '#careers' },
      { label: 'Security & Trust', href: '#security' },
      { label: 'Contact', href: '#contact' }
    ]
  }
]