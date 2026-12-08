import type {
  ClientProfile,
  PortfolioProject,
  ProcessStep,
  ServiceDetail,
} from '../types';

export const BRAND = {
  fullName: 'Dream Big – Digital Solutions',
  shortName: 'DB Pro',
  tagline: 'Think Bigger. Build Smarter. Grow Digitally.',
  website: 'https://www.dbpro.digital',
  domain: 'dbpro.digital',
  email: 'team@dbpro.digital',
  phoneDisplay: '+91 8248976853',
  phoneHref: 'tel:+918248976853',
  whatsappHref:
    'https://wa.me/918248976853?text=Hi%20Dream%20Big%20team%2C%20I%27d%20like%20to%20discuss%20a%20project.',
  location: 'Chennai, India',
  hours: 'Mon – Sat · 9:00 AM – 8:00 PM IST',
  formEndpoint:
    'https://script.google.com/macros/s/AKfycbzxtJg-LX77BTeMnLkS0RFNtusHsbK9kJW0mxRqblJwL6FD8thxSbh_DtGJgn1oXRkK/exec',
} as const;

export const CLIENTS: ClientProfile[] = [
  {
    slug: 'future-fortune',
    name: 'Future Fortune',
    industry: 'Education & Consulting',
    sectorCategory: 'Education & Advisory',
    tagline: 'Ensuring Milestone For Your Education',
    summary:
      'Education and student advisory consultancy partnered with DB Pro for clear brand positioning, digital marketing, and student-focused lead generation.',
    description:
      'Guiding ambitious students toward global academic milestones through clear brand positioning, targeted digital campaigns, and structured student-focused lead generation.',
    servicesProvided: ['Brand Positioning', 'Digital Marketing', 'Lead Generation'],
    serviceSlugs: [
      'branding-creative-design',
      'meta-google-advertising',
      'landing-page-development',
    ],
    projectSlug: 'future-fortune',
    mediaKey: 'future-fortune',
  },
  {
    slug: 'valli-enterprises-softyn',
    name: 'Valli Enterprises | Softyn',
    industry: 'Water Treatment Solutions',
    sectorCategory: 'Industrial & Infrastructure',
    tagline: 'Complete Water Treatment Solutions',
    summary:
      'Residential, commercial, and industrial water treatment provider working with DB Pro on brand strategy, creative content, and digital visibility.',
    description:
      'Delivering end-to-end residential, commercial, and industrial water treatment systems under the Valli Enterprises & Softyn banner, supported by structured brand storytelling and digital growth.',
    servicesProvided: ['Brand Strategy', 'Creative Content', 'Digital Visibility'],
    serviceSlugs: [
      'branding-creative-design',
      'website-design-development',
      'search-engine-optimization',
    ],
    projectSlug: 'valli-enterprises-softyn',
    mediaKey: 'valli-enterprises',
  },
  {
    slug: 'abhivairavan',
    name: 'AbhiVairavan',
    industry: 'Bathfittings · Tiles · Plumbing',
    sectorCategory: 'Architectural Retail',
    tagline: 'Bathfittings · Tiles · Plumbing Materials',
    summary:
      'Architectural bathfittings, designer tiles, and plumbing showroom partnering with DB Pro for visual identity, social media, and regional market presence.',
    description:
      'A trusted destination for contemporary bathfittings, designer tiles, and quality plumbing materials — strengthened with cohesive visual branding and customer-centric regional marketing.',
    servicesProvided: ['Visual Identity', 'Social Media', 'Local Growth'],
    serviceSlugs: [
      'branding-creative-design',
      'social-media-management',
      'video-production-editing',
    ],
    projectSlug: 'abhivairavan',
    mediaKey: 'abhivairavan',
  },
];

export const PROJECTS: PortfolioProject[] = [
  {
    slug: 'future-fortune',
    title: 'Future Fortune — Education Brand & Digital Acquisition',
    clientName: 'Future Fortune',
    clientSlug: 'future-fortune',
    category: 'Digital Marketing & Branding',
    industry: 'Education & Consulting',
    tagline: 'Ensuring Milestone For Your Education',
    summary:
      'Clear brand positioning, targeted digital campaign architecture, and student-focused lead generation for an education consultancy guiding learners toward international academic milestones.',
    overview:
      'Future Fortune needed a trustworthy, structured digital presence that spoke clearly to both ambitious students and parents navigating higher education choices. DB Pro aligned their brand messaging with focused digital acquisition and inquiry pathways.',
    challenge:
      'Prospective students and families evaluate education consultants primarily on credibility, clarity, and responsiveness. Standing apart from generic admission ads required disciplined brand positioning and straightforward inquiry journeys.',
    solution:
      'We refined Future Fortune’s digital communication across brand positioning, campaign creatives, and lead-capture messaging so prospective students immediately understand available pathways and how to book an academic consultation.',
    scopeDelivered: [
      'Brand Positioning & Messaging Clarity',
      'Digital Marketing Campaign Direction',
      'Student-Focused Lead Generation Funnels',
      'Consistent Visual Assets for Admissions Outreach',
    ],
    serviceSlugs: [
      'branding-creative-design',
      'meta-google-advertising',
      'landing-page-development',
    ],
    mediaKey: 'future-fortune',
  },
  {
    slug: 'valli-enterprises-softyn',
    title: 'Valli Enterprises | Softyn — Brand Strategy & Digital Visibility',
    clientName: 'Valli Enterprises | Softyn',
    clientSlug: 'valli-enterprises-softyn',
    category: 'Brand Strategy & Content',
    industry: 'Water Treatment Solutions',
    tagline: 'Complete Water Treatment Solutions',
    summary:
      'Unified brand storytelling, technical clarity, and digital visibility for end-to-end residential, commercial, and industrial water treatment systems under Valli Enterprises and Softyn.',
    overview:
      'Operating across residential, commercial, and industrial segments, Valli Enterprises | Softyn required a cohesive brand voice and modern digital visibility that communicates engineering reliability to homeowners and institutional buyers alike.',
    challenge:
      'Technical water treatment solutions can often appear complex or fragmented across consumer and commercial offerings. The brand needed clear positioning that connected Valli Enterprises’ engineering depth with Softyn’s approachable product identity.',
    solution:
      'DB Pro structured a cohesive brand strategy and creative content direction that highlights solution breadth, builds buyer confidence, and strengthens search and social discoverability across target markets.',
    scopeDelivered: [
      'Dual-Brand Strategy (Valli Enterprises & Softyn)',
      'Structured Creative Content & Product Storytelling',
      'Digital Visibility & Discoverability Foundations',
      'Cross-Segment Communication Assets',
    ],
    serviceSlugs: [
      'branding-creative-design',
      'website-design-development',
      'search-engine-optimization',
    ],
    mediaKey: 'valli-enterprises',
  },
  {
    slug: 'abhivairavan',
    title: 'AbhiVairavan — Visual Identity & Regional Social Presence',
    clientName: 'AbhiVairavan',
    clientSlug: 'abhivairavan',
    category: 'Branding & Social Media',
    industry: 'Bathfittings · Tiles · Plumbing',
    tagline: 'Bathfittings · Tiles · Plumbing Materials',
    summary:
      'Cohesive visual identity, social media storytelling, and customer-centric regional marketing for a premier destination in contemporary bathfittings, designer tiles, and plumbing materials.',
    overview:
      'AbhiVairavan serves homeowners, architects, and builders seeking contemporary bathfittings, designer tiles, and dependable plumbing materials. DB Pro partnered with the brand to bring showroom-level polish to its digital presence.',
    challenge:
      'Building materials and showroom retail frequently suffer from cluttered promotional graphics that fail to reflect the real quality of the products on display.',
    solution:
      'We crafted a clean visual identity language and consistent regional social media presence that showcases contemporary fixtures and tile collections with architectural restraint, encouraging showroom inquiries and local brand recall.',
    scopeDelivered: [
      'Cohesive Visual Identity Application',
      'Ongoing Social Media Content & Design Systems',
      'Regional Brand Awareness & Local Growth Campaigns',
      'Product & Showroom Visual Presentation',
    ],
    serviceSlugs: [
      'branding-creative-design',
      'social-media-management',
      'video-production-editing',
    ],
    mediaKey: 'abhivairavan',
  },
];

export const SERVICES: ServiceDetail[] = [
  {
    id: 'web-dev',
    index: '01',
    slug: 'website-design-development',
    title: 'Website Design & Development',
    shortTitle: 'Websites',
    category: 'Digital Products',
    iconKey: 'globe',
    summary:
      'Fast, responsive, conversion-ready websites engineered to establish authority, clarify your offering, and support long-term business growth.',
    headline: 'Websites built for credibility, clarity, and modern business performance.',
    overview:
      'Your website is the core digital headquarters of your business. We design and engineer custom, responsive websites with structured information architecture, clean code, accessible interfaces, and clear inquiry paths that turn first-time visitors into serious conversations.',
    problemsSolved: [
      'Outdated websites that undermine credibility with enterprise or high-value buyers',
      'Slow-loading pages and clumsy mobile layouts that cause prospective clients to drop off',
      'Unclear messaging and confusing navigation that fail to explain what your business actually offers',
      'Rigid templates that cannot scale as your services, portfolio, or team expand',
    ],
    approach: [
      {
        step: '01',
        title: 'Information Architecture & Content Mapping',
        description:
          'We organize your pages, service hierarchy, and user journeys around how real buyers evaluate and contact your company.',
      },
      {
        step: '02',
        title: 'Custom UI/UX Design Systems',
        description:
          'We design clean, brand-aligned layouts with intentional typography, balanced spacing, and mobile-first responsiveness.',
      },
      {
        step: '03',
        title: 'Modern Frontend & CMS Engineering',
        description:
          'We build fast, maintainable websites with clean semantic markup, SEO foundations, analytics wiring, and reliable lead forms.',
      },
      {
        step: '04',
        title: 'Quality Assurance & Launch Handover',
        description:
          'Every screen is tested across desktop, tablet, and mobile viewports before launch, followed by clear documentation and support.',
      },
    ],
    deliverables: [
      'Sitemap & Wireframe Architecture',
      'Custom Responsive UI/UX Design',
      'Production-Ready Web Development',
      'On-Page Technical SEO & OpenGraph Setup',
      'Contact Form & Analytics Integration',
      'Cross-Device Performance & QA Review',
    ],
    whyDbPro: [
      'Every layout decision serves business communication rather than decorative trends',
      'Direct collaboration with designers and developers from kickoff through launch',
      'Built with clean, maintainable structure ready for future pages and campaigns',
    ],
    relatedClientSlugs: ['valli-enterprises-softyn', 'future-fortune'],
    faqs: [
      {
        question: 'How long does a business website project typically take?',
        answer:
          'Most business and agency websites take between 3 and 6 weeks depending on page count, content readiness, and custom integrations. We provide a clear milestone schedule before starting.',
      },
      {
        question: 'Will our website work cleanly on phones and tablets?',
        answer:
          'Yes. Every website we build is designed and tested for mobile, tablet, laptop, and wide desktop screens with legible typography and accessible navigation.',
      },
      {
        question: 'Can we update content or blog posts ourselves after launch?',
        answer:
          'Yes. Depending on your needs, we can integrate a structured CMS so your team can publish articles or update content cleanly without editing code.',
      },
    ],
  },
  {
    id: 'landing-pages',
    index: '02',
    slug: 'landing-page-development',
    title: 'Landing Page Development',
    shortTitle: 'Landing Pages',
    category: 'Conversion Engineering',
    iconKey: 'layout',
    summary:
      'Focused, high-clarity campaign and product landing pages built to guide ad traffic toward qualified inquiries and bookings.',
    headline: 'Focused landing pages designed to turn campaign traffic into clear inquiries.',
    overview:
      'Sending paid traffic or campaign audiences to a generic homepage creates friction. We design and build dedicated landing pages aligned directly to your campaign message, audience intent, and lead capture workflow.',
    problemsSolved: [
      'Paid campaign traffic bouncing because the destination page does not match the ad promise',
      'Cluttered pages with too many competing links distracting visitors from submitting an inquiry',
      'Slow mobile landing pages that lose leads on cellular connections',
      'Lack of clear tracking between ad clicks and actual form submissions',
    ],
    approach: [
      {
        step: '01',
        title: 'Offer & Audience Alignment',
        description:
          'We match the headline, value proposition, and proof points directly to the exact audience and campaign intent.',
      },
      {
        step: '02',
        title: 'Conversion-Focused Layout',
        description:
          'We structure scannable sections, friction-free lead forms, and clear calls to action without noisy gimmicks.',
      },
      {
        step: '03',
        title: 'Fast Build & Tracking Setup',
        description:
          'We deploy lightweight pages wired to your form destination, WhatsApp, CRM, and conversion events.',
      },
    ],
    deliverables: [
      'Conversion-Structured Copy Framework',
      'Custom Mobile-First Landing Page Design',
      'Fast, Lightweight Code Implementation',
      'Validated Lead Capture Form Integration',
      'Conversion & Event Tracking Readiness',
    ],
    whyDbPro: [
      'Aligned closely with both creative messaging and performance advertising standards',
      'Clean, trustworthy visual presentation that strengthens brand perception during campaigns',
      'Structured for straightforward testing and iteration over time',
    ],
    relatedClientSlugs: ['future-fortune'],
    faqs: [
      {
        question: 'When should we use a dedicated landing page instead of our main website?',
        answer:
          'Dedicated landing pages are ideal when running targeted Meta or Google Ads, promoting a specific service, launching an intake season, or capturing event/consultation registrations.',
      },
      {
        question: 'Can the landing page connect to our existing CRM or Google Sheet?',
        answer:
          'Yes. We connect inquiry forms directly to your existing email workflow, Google Sheets, or CRM pipeline so leads arrive immediately.',
      },
    ],
  },
  {
    id: 'paid-ads',
    index: '03',
    slug: 'meta-google-advertising',
    title: 'Meta & Google Advertising',
    shortTitle: 'Paid Media',
    category: 'Performance Marketing',
    iconKey: 'megaphone',
    summary:
      'Structured paid search and social advertising campaigns focused on reaching qualified buyers with transparent reporting and disciplined budget management.',
    headline: 'Disciplined paid media built around audience intent and measurable inquiry workflows.',
    overview:
      'Paid advertising works best when targeting, creative clarity, and landing experiences operate together. DB Pro plans, launches, and manages Meta (Facebook & Instagram) and Google Search/Display campaigns with clear tracking, iterative creative testing, and transparent reporting.',
    problemsSolved: [
      'Ad spend wasted on overly broad audiences or poorly structured campaigns',
      'Generic ad creatives that fail to earn attention or communicate real business value',
      'Opaque agency reporting that focuses on vanity impressions instead of inquiry quality',
      'Disconnected ads and landing pages that leak prospective customers',
    ],
    approach: [
      {
        step: '01',
        title: 'Audience & Keyword Research',
        description:
          'We map search intent, geographic focus, and buyer segments relevant to your actual services and service areas.',
      },
      {
        step: '02',
        title: 'Campaign Structure & Creative Production',
        description:
          'We build organized ad sets paired with clean, on-brand visuals and straightforward copy.',
      },
      {
        step: '03',
        title: 'Tracking & Continuous Optimization',
        description:
          'We monitor click quality, inquiry volume, and cost trends regularly—refining targeting, bids, and creative angles based on real data.',
      },
    ],
    deliverables: [
      'Campaign Architecture & Audience Strategy',
      'Ad Copywriting & Visual Creative Variants',
      'Conversion Tracking & Pixel/Tag Verification',
      'Ongoing Bid, Budget & Audience Optimization',
      'Clear Periodic Performance Summaries',
    ],
    whyDbPro: [
      'Honest, realistic media planning with zero fabricated promises or inflated vanity claims',
      'Creative, landing page, and media buying managed under one unified team',
      'Full visibility into ad accounts, spend allocation, and real inquiry data',
    ],
    relatedClientSlugs: ['future-fortune', 'abhivairavan'],
    faqs: [
      {
        question: 'Do you guarantee a specific number of leads or fixed return on ad spend?',
        answer:
          'No ethical agency can guarantee fixed ad outcomes because auction costs, market demand, and sales closing vary by business. We commit to disciplined campaign structure, high-craft creatives, transparent tracking, and continuous data-led optimization.',
      },
      {
        question: 'Do we retain ownership of our Meta and Google ad accounts?',
        answer:
          'Always. Your ad accounts, billing, audience data, and campaign history remain 100% owned by your organization.',
      },
    ],
  },
  {
    id: 'social-media',
    index: '04',
    slug: 'social-media-management',
    title: 'Social Media Management',
    shortTitle: 'Social Media',
    category: 'Brand Presence',
    iconKey: 'share',
    summary:
      'Consistent, brand-aligned social media strategy, visual design, and content calendars that keep your business visible and trustworthy.',
    headline: 'Consistent social presence that reflects the real quality of your business.',
    overview:
      'When prospective clients hear about your company, your social channels are often the first place they check. We plan, design, write, and manage cohesive social content across Instagram, LinkedIn, and Facebook so your brand communicates authority every week.',
    problemsSolved: [
      'Inconsistent posting schedules that make an active business look dormant online',
      'Mismatched templates and low-craft graphics that dilute brand positioning',
      'Content calendars filled with generic festival posts instead of meaningful business storytelling',
      'Internal teams spending hours scrambling for visuals and captions each week',
    ],
    approach: [
      {
        step: '01',
        title: 'Content Pillars & Tone Alignment',
        description:
          'We define clear recurring themes—products, expertise, process, and brand stories—tailored to your audience.',
      },
      {
        step: '02',
        title: 'Visual Grid & Monthly Calendar',
        description:
          'We design clean, on-brand static posts, carousels, and short-form video concepts organized into an approval-ready calendar.',
      },
      {
        step: '03',
        title: 'Publishing & Insights Review',
        description:
          'We maintain publishing cadence and review engagement patterns to steadily refine topics and formats.',
      },
    ],
    deliverables: [
      'Channel Audit & Content Pillar Framework',
      'Monthly Editorial Content Calendar',
      'Custom Branded Social Creatives & Carousels',
      'Caption Copywriting & Platform Formatting',
      'Monthly Reach & Engagement Review',
    ],
    whyDbPro: [
      'Design-led social feeds built around your real brand system rather than generic stock templates',
      'Clear approval workflow so you always review content before publication',
      'Integrated with your website, branding, and advertising campaigns',
    ],
    relatedClientSlugs: ['abhivairavan', 'valli-enterprises-softyn'],
    faqs: [
      {
        question: 'Which platforms do you manage?',
        answer:
          'We primarily manage Instagram, Facebook, LinkedIn, and YouTube Shorts, focusing on the channels where your actual buyers spend time.',
      },
      {
        question: 'Do we approve posts before they go live?',
        answer:
          'Yes. Every batch of creatives and captions is shared with you for clear review and sign-off before scheduling.',
      },
    ],
  },
  {
    id: 'branding',
    index: '05',
    slug: 'branding-creative-design',
    title: 'Branding & Creative Design',
    shortTitle: 'Branding',
    category: 'Brand Identity',
    iconKey: 'palette',
    summary:
      'Distinctive visual identities, brand strategy, and cohesive design systems that give your business an unmistakable, enduring presence.',
    headline: 'Cohesive brand systems designed for recognition, trust, and longevity.',
    overview:
      'A strong brand goes far beyond a single logo. DB Pro builds complete visual and verbal identity systems—positioning, typography, color palettes, brand guidelines, and marketing collateral—so every touchpoint signals professionalism and clarity.',
    problemsSolved: [
      'Fragmented logos, fonts, and colors across website, packaging, brochures, and social channels',
      'Visual identity that looks dated or blends into regional competitors',
      'New ventures launching without clear positioning or repeatable brand rules',
      'Sales and marketing teams lacking polished company decks and collateral',
    ],
    approach: [
      {
        step: '01',
        title: 'Brand Discovery & Positioning',
        description:
          'We clarify your audience, market differentiation, brand promise, and voice before designing a single visual element.',
      },
      {
        step: '02',
        title: 'Identity Exploration & Craft',
        description:
          'We develop logo marks, typography pairings, color architecture, and layout principles tested across real-world applications.',
      },
      {
        step: '03',
        title: 'Guidelines & Collateral Handover',
        description:
          'We package source files and practical brand usage guidelines so your internal team and partners stay consistent.',
      },
    ],
    deliverables: [
      'Brand Positioning & Messaging Direction',
      'Primary Logo, Wordmark & Icon System',
      'Color Palette & Typography Hierarchy',
      'Brand Usage Guidelines Document',
      'Stationery, Deck & Digital Collateral Templates',
    ],
    whyDbPro: [
      'Timeless, disciplined aesthetic built to age gracefully rather than chase short-lived trends',
      'Proven across education, industrial water systems, and architectural retail brands',
      'Seamless handoff from brand identity straight into web and digital campaigns',
    ],
    relatedClientSlugs: ['future-fortune', 'valli-enterprises-softyn', 'abhivairavan'],
    faqs: [
      {
        question: 'Can you refresh our existing brand without throwing away brand recognition?',
        answer:
          'Yes. For established businesses, we frequently modernize typography, layout systems, and brand collateral while preserving your existing logo equity and customer recognition.',
      },
      {
        question: 'What file formats are included at completion?',
        answer:
          'You receive print-ready vector files (SVG, PDF, EPS) and optimized digital exports (PNG, WebP) along with a clear usage guide.',
      },
    ],
  },
  {
    id: 'video',
    index: '06',
    slug: 'video-production-editing',
    title: 'Video Production & Editing',
    shortTitle: 'Video',
    category: 'Motion & Storytelling',
    iconKey: 'video',
    summary:
      'Clean commercial video production, short-form reels, brand explainers, and editorial post-production tailored for modern digital platforms.',
    headline: 'Purpose-built brand videos and edits engineered for clarity and attention.',
    overview:
      'Video communicates product quality, physical space, and human expertise faster than static text alone. We handle concept scripting, production direction, editing, color grading, and motion graphics for brand films, product showcases, and social reels.',
    problemsSolved: [
      'Raw phone footage that does not reflect the true quality of your showroom, team, or product',
      'Slow-paced edits that lose viewers in the first three seconds on social feeds',
      'Inconsistent captions, audio levels, and visual framing across video assets',
      'Difficulty translating complex products or services into clear visual stories',
    ],
    approach: [
      {
        step: '01',
        title: 'Concept & Shot Planning',
        description:
          'We map the story arc, key talking points, and visual framing around where the video will be watched.',
      },
      {
        step: '02',
        title: 'Production & Editorial Post-Production',
        description:
          'We combine clean pacing, crisp audio mixing, subtle motion typography, and natural color grading.',
      },
      {
        step: '03',
        title: 'Multi-Format Delivery',
        description:
          'Every project is exported in the right aspect ratios for websites, YouTube, Instagram Reels, and ad placements.',
      },
    ],
    deliverables: [
      'Video Concept, Script & Storyboard Direction',
      'Brand Showcase & Product Feature Edits',
      'Short-Form Vertical Reels & Ad Variations',
      'Clean Motion Graphics, Captions & Audio Polish',
      'Web & Social Platform-Ready Exports',
    ],
    whyDbPro: [
      'Editorial pacing and clean visual taste—never cluttered with distracting gimmicks',
      'Aligned with your broader brand identity and campaign goals',
      'Practical turnaround suited for ongoing marketing schedules',
    ],
    relatedClientSlugs: ['abhivairavan', 'valli-enterprises-softyn'],
    faqs: [
      {
        question: 'Can you edit footage we have already captured at our office or showroom?',
        answer:
          'Yes. We work both with client-supplied footage and full planned production shoots depending on location and project scope.',
      },
      {
        question: 'Do you provide both horizontal website videos and vertical reels?',
        answer:
          'Yes. We plan framing and exports so key footage can serve both widescreen web embeds and vertical social placements cleanly.',
      },
    ],
  },
  {
    id: 'seo',
    index: '07',
    slug: 'search-engine-optimization',
    title: 'Search Engine Optimization',
    shortTitle: 'SEO',
    category: 'Organic Growth',
    iconKey: 'search',
    summary:
      'Technical SEO foundations, structured site architecture, and helpful content strategy designed to strengthen long-term organic visibility.',
    headline: 'Sustainable search visibility grounded in clean technical foundations and useful content.',
    overview:
      'Search visibility is built on technical hygiene, clear page structure, local relevance, and genuinely helpful content—not shortcuts. DB Pro audits and strengthens your website’s technical SEO, on-page structure, local business signals, and editorial roadmap.',
    problemsSolved: [
      'Websites with broken metadata, duplicate headings, or poor crawlability holding back discovery',
      'Service pages that fail to match how local and regional customers actually search',
      'Over-reliance on paid ads with no compounding organic search foundation',
      'Confusing analytics with no clear view of which pages attract relevant search visitors',
    ],
    approach: [
      {
        step: '01',
        title: 'Technical & On-Page Audit',
        description:
          'We inspect crawlability, site speed, heading hierarchy, internal linking, sitemaps, and structured schema markup.',
      },
      {
        step: '02',
        title: 'Keyword & Page Architecture',
        description:
          'We align service pages, local landing signals, and editorial content with real buyer search intent.',
      },
      {
        step: '03',
        title: 'Iterative Content & Search Monitoring',
        description:
          'We track search impressions, click-through behavior, and indexing health to steadily expand organic reach.',
      },
    ],
    deliverables: [
      'Technical SEO & Site Health Audit',
      'Keyword & Search Intent Mapping',
      'On-Page Metadata, Schema & Internal Link Optimization',
      'Local SEO & Business Profile Alignment',
      'Ongoing Search Console Reporting & Content Guidance',
    ],
    whyDbPro: [
      'Strict adherence to white-hat technical and editorial best practices',
      'Direct collaboration between web developers and search strategists for clean implementation',
      'Transparent reporting focused on qualified discovery rather than empty promises',
    ],
    relatedClientSlugs: ['valli-enterprises-softyn', 'future-fortune'],
    faqs: [
      {
        question: 'Can you guarantee a #1 ranking on Google?',
        answer:
          'No—search algorithms evolve continuously and no agency controls Google’s rankings. What we do guarantee is clean technical implementation, sound on-page architecture, honest reporting, and steady editorial improvement.',
      },
      {
        question: 'How soon does SEO typically show measurable progress?',
        answer:
          'Technical fixes and indexing improvements often take effect within weeks, while meaningful organic traffic growth generally compounds over 3 to 6 months of consistent execution.',
      },
    ],
  },
  {
    id: 'crm-automation',
    index: '08',
    slug: 'crm-business-automation',
    title: 'CRM & Business Automation',
    shortTitle: 'CRM & Automation',
    category: 'Operations & Systems',
    iconKey: 'workflow',
    summary:
      'Connected lead pipelines, CRM configuration, and practical workflow automation that eliminate manual follow-up gaps and save team hours.',
    headline: 'Connected lead workflows and CRM systems that keep every inquiry moving.',
    overview:
      'Generating inquiries is only half the equation—responding quickly and tracking every opportunity consistently is where businesses win. DB Pro designs and implements practical CRM setups, form-to-sheet/CRM routing, automated notifications, and follow-up workflows tailored to how your team works.',
    problemsSolved: [
      'Website and ad leads scattered across emails, WhatsApp messages, and spreadsheets',
      'Slow inquiry response times because leads are not routed immediately to the right team member',
      'Manual data entry errors when moving contact details between marketing tools and sales trackers',
      'No clear visibility into active inquiries, follow-up stages, or pipeline bottlenecks',
    ],
    approach: [
      {
        step: '01',
        title: 'Workflow & Lead-Flow Mapping',
        description:
          'We trace every touchpoint from initial inquiry to follow-up so nothing falls through the cracks.',
      },
      {
        step: '02',
        title: 'CRM & Integration Architecture',
        description:
          'We configure pipelines, form webhooks, Google Sheets or CRM connectors, and instant team alerts.',
      },
      {
        step: '03',
        title: 'Testing & Team Onboarding',
        description:
          'We validate every trigger end-to-end and document workflows clearly for your daily operations team.',
      },
    ],
    deliverables: [
      'End-to-End Lead Flow & Process Blueprint',
      'CRM Pipeline & Contact Stage Configuration',
      'Website, Ad Form & Sheet/CRM Webhook Integrations',
      'Automated Inquiry Acknowledgements & Team Notifications',
      'Operational Handover & Documentation',
    ],
    whyDbPro: [
      'Practical, maintainable automations built around real business habits—not over-engineered complexity',
      'Direct integration between your website, landing pages, and sales tracking tools',
      'Clear ownership and zero hidden vendor lock-in',
    ],
    relatedClientSlugs: ['future-fortune', 'valli-enterprises-softyn'],
    faqs: [
      {
        question: 'Do we need expensive enterprise software to automate our lead workflow?',
        answer:
          'Not necessarily. We recommend right-sized tools—from structured Google Workspace & Sheets pipelines to established CRM platforms—matched to your team size and volume.',
      },
      {
        question: 'Can you integrate our existing website forms and WhatsApp inquiries?',
        answer:
          'Yes. We connect existing web forms, landing pages, and campaign lead forms into one unified tracking flow with instant notifications.',
      },
    ],
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discover',
    summary: 'Understand your business, audience, and current digital footprint.',
    details:
      'We begin by listening closely—auditing your existing brand, website, competitors, and commercial objectives so every decision rests on real context.',
  },
  {
    number: '02',
    title: 'Strategize',
    summary: 'Define a clear roadmap across positioning, channels, and technology.',
    details:
      'We translate findings into a practical plan outlining scope, messaging hierarchy, deliverables, and timelines with zero ambiguity.',
  },
  {
    number: '03',
    title: 'Design',
    summary: 'Craft clean, cohesive interfaces, brand assets, and content systems.',
    details:
      'Our creative team develops refined visual systems, prototypes, and brand assets built for legibility, trust, and consistency across devices.',
  },
  {
    number: '04',
    title: 'Develop',
    summary: 'Build fast, reliable web platforms, campaigns, and connected workflows.',
    details:
      'We engineer clean, responsive websites, tracking pipelines, CRM connections, and campaign assets tested thoroughly before release.',
  },
  {
    number: '05',
    title: 'Launch & Grow',
    summary: 'Deploy smoothly, measure real engagement, and refine continuously.',
    details:
      'Post-launch, we monitor performance, refine messaging and creative execution, and support your evolving digital needs over time.',
  },
];

export const DIFFERENTIATORS = [
  {
    number: '01',
    title: 'Business-Focused Digital Strategies',
    description:
      'Every website, brand refresh, and campaign starts from commercial clarity—who you serve, what differentiates you, and how buyers make decisions.',
  },
  {
    number: '02',
    title: 'Creative & Modern Execution',
    description:
      'Clean typography, architectural layouts, and contemporary visual direction that position your organization alongside established category leaders.',
  },
  {
    number: '03',
    title: 'Integrated Digital Solutions',
    description:
      'Branding, web development, paid media, SEO, video, and CRM automation working as one connected system instead of disconnected freelancers.',
  },
  {
    number: '04',
    title: 'Technology-Driven Approach',
    description:
      'Modern web performance, clean semantic markup, structured analytics, and dependable workflow automation engineered for everyday reliability.',
  },
  {
    number: '05',
    title: 'Focus on Long-Term Growth',
    description:
      'We build durable brand equity, maintainable websites, and repeatable acquisition pipelines rather than short-term visual gimmicks.',
  },
  {
    number: '06',
    title: 'Direct & Transparent Communication',
    description:
      'You speak directly with the strategists, designers, and developers executing your work—with clear milestones and honest reporting.',
  },
];

export const PORTFOLIO_CATEGORIES = [
  'All',
  'Digital Marketing & Branding',
  'Brand Strategy & Content',
  'Branding & Social Media',
] as const;

export const BUDGET_OPTIONS = [
  'Under ₹50,000',
  '₹50,000 – ₹1,50,000',
  '₹1,50,000 – ₹3,50,000',
  '₹3,50,000+',
  'Monthly Retainer / Ongoing',
  'Not sure yet — Let’s discuss',
] as const;

export function getServiceBySlug(slug?: string): ServiceDetail | undefined {
  if (!slug) return undefined;
  return SERVICES.find((service) => service.slug === slug);
}

export function getProjectBySlug(slug?: string): PortfolioProject | undefined {
  if (!slug) return undefined;
  return PROJECTS.find((project) => project.slug === slug);
}

export function getClientBySlug(slug?: string): ClientProfile | undefined {
  if (!slug) return undefined;
  return CLIENTS.find((client) => client.slug === slug);
}

export function filterProjectsByCategory(category: string): PortfolioProject[] {
  if (!category || category === 'All') {
    return PROJECTS;
  }
  return PROJECTS.filter((project) => project.category === category);
}

export function getProjectsForClient(clientSlug: string): PortfolioProject[] {
  return PROJECTS.filter((project) => project.clientSlug === clientSlug);
}

export function getRelatedProjectsForService(serviceSlug: string): PortfolioProject[] {
  return PROJECTS.filter((project) => project.serviceSlugs.includes(serviceSlug));
}

export function getServicesBySlugs(slugs: string[]): ServiceDetail[] {
  return slugs
    .map((slug) => SERVICES.find((s) => s.slug === slug))
    .filter((s): s is ServiceDetail => Boolean(s));
}
