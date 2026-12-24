import { siteAsset } from '@/lib/site-path'
import {
  CodeXml,
  Film,
  LayoutPanelLeft,
  Megaphone,
  MonitorSmartphone,
  Palette,
  PenTool,
  RefreshCw,
  Rocket,
  Route,
  SearchCheck,
  ShieldCheck,
  UserStar,
  Wallet,
  WandSparkles,
  Zap,
} from 'lucide-react'

export const services = [
  {
    icon: Palette,
    title: 'Graphic Design & Branding',
    description: 'Logos, brand identity, social media creatives, posters, banners, brochures and full stationery systems.',
    image: siteAsset('/images/card-svc-graphic-01.jpg'),
  },
  {
    icon: CodeXml,
    title: 'Web Development',
    description: 'Business, portfolio, landing and e-commerce websites — responsive, fast and built for real business goals.',
    image: siteAsset('/images/card-svc-web-01.jpg'),
  },
  {
    icon: LayoutPanelLeft,
    title: 'UI/UX Design',
    description: 'Website and app interfaces, wireframes, user flows, prototypes and reusable Figma design systems.',
    image: siteAsset('/images/card-svc-uiux-01.jpg'),
  },
  {
    icon: Film,
    title: 'Video Editing',
    description: 'Reels, Shorts, YouTube videos, promos, event highlights, logo animations and clean motion graphics.',
    image: siteAsset('/images/card-svc-video-01.jpg'),
  },
  {
    icon: Megaphone,
    title: 'Digital Marketing',
    description: 'Social media content, monthly calendars, campaign creatives and consistent brand presence online.',
    image: siteAsset('/images/card-svc-marketing-01.jpg'),
  },
  {
    icon: WandSparkles,
    title: 'Other Creative Services',
    description: 'Pitch decks, presentations, resumes, invitations, certificates, catalogs and AI-assisted creative assets.',
    image: siteAsset('/images/card-svc-other-01.jpg'),
  },
]

export const reasons = [
  {
    icon: UserStar,
    title: 'Founder-Led, Personal Service',
    description: 'You work directly with the designer behind the work — clear communication, no layers in between.',
  },
  {
    icon: Zap,
    title: 'Design With a Purpose',
    description: "Every choice supports your message and your goals, not just decoration for decoration's sake.",
  },
  {
    icon: Wallet,
    title: 'Startup-Friendly Pricing',
    description: 'Introductory packages designed for small budgets, with clear deliverables stated upfront.',
  },
  {
    icon: RefreshCw,
    title: 'Revisions Included',
    description: 'Agreed revision rounds are part of the package so we refine the work together until it feels right.',
  },
  {
    icon: MonitorSmartphone,
    title: 'Built Responsive',
    description: 'Websites and digital work are designed to look and work correctly across phones, tablets and desktops.',
  },
  {
    icon: ShieldCheck,
    title: 'Honest & Transparent',
    description: "Clear scope, honest timelines and no inflated claims — you always know exactly what you're getting.",
  },
]

export const projects = [
  {
    category: 'Logo & Branding',
    title: 'Aureliq — Brand Identity Concept',
    description:
      'A minimal, premium identity concept for a modern lifestyle brand, built around a geometric monogram and a calm violet palette.',
    image: siteAsset('/images/work-brand-01.jpg'),
  },
  {
    category: 'Web Development',
    title: 'Nova Consulting — Website Concept',
    description:
      'A responsive multi-section business website concept with clear service hierarchy and a strong consultation call to action.',
    image: siteAsset('/images/work-web-01.jpg'),
  },
  {
    category: 'UI/UX Design',
    title: 'Flux — Mobile App UI Concept',
    description:
      'An app interface concept exploring user flows, wireframes and a consistent component library for a finance tool.',
    image: siteAsset('/images/work-uiux-01.jpg'),
  },
  {
    category: 'Video Editing',
    title: 'Pulse — Social Reel Edit Concept',
    description: 'A fast-paced short-form reel concept with punchy titles, beat-synced cuts and animated captions.',
    image: siteAsset('/images/work-video-01.jpg'),
  },
  {
    category: 'Digital Marketing',
    title: 'Orbit — Social Campaign Concept',
    description: 'A monthly social media content concept with a consistent grid, campaign creatives and a content calendar.',
    image: siteAsset('/images/work-social-01.jpg'),
  },
  {
    category: 'Graphic Design',
    title: 'Verdant — Packaging Concept',
    description: 'A product packaging and poster concept exploring typography, print layout and shelf presence.',
    image: siteAsset('/images/work-packaging-01.jpg'),
  },
]

export const steps = [
  {
    icon: SearchCheck,
    title: 'Discover',
    description:
      'We start by understanding your business, audience and goals, so every design decision has a reason behind it.',
  },
  {
    icon: Route,
    title: 'Plan',
    description: 'Scope, deliverables, timeline and direction are agreed upfront — no guesswork, no surprises.',
  },
  {
    icon: PenTool,
    title: 'Design',
    description: 'Concepts come to life with a clear visual direction, presented for your feedback and refinement.',
  },
  {
    icon: CodeXml,
    title: 'Develop',
    description: 'For websites and digital work, designs are built responsive, tested and optimised for real devices.',
  },
  {
    icon: Rocket,
    title: 'Deliver',
    description: 'Final files are handed over in organised formats, with guidance on how to use them going forward.',
  },
]

export const packages = [
  {
    name: 'Starter Design Package',
    tagline: 'Best for quick creatives',
    price: '₹1,499',
    features: ['3 social media posts', '1 promotional creative', '2 revision rounds', 'Digital delivery'],
    note: 'Suggested turnaround: 3–5 working days',
  },
  {
    name: 'Business Branding Package',
    tagline: 'Best for new brands',
    price: '₹3,999',
    popular: true,
    features: [
      'Logo concept + selected final logo',
      'Color palette & typography',
      'Business card design',
      '3 social media templates',
      '2 revision rounds',
    ],
    note: 'Introductory pricing — final quote depends on scope',
  },
  {
    name: 'Business Website Package',
    tagline: 'Best for going online',
    price: '₹9,999+',
    features: [
      'Up to 5 agreed pages',
      'Responsive layout',
      'Contact form or WhatsApp link',
      'Basic on-page SEO setup',
      'Testing & deployment assistance',
    ],
    note: 'Domain, hosting & maintenance quoted separately',
  },
  {
    name: 'Social Media Monthly',
    tagline: 'Best for consistent growth',
    price: '₹5,999/mo',
    features: ['12 designed posts', '4 short-form edited videos', 'Monthly content calendar', 'Basic scheduling & summary'],
    note: 'Ad budgets, filming & extra tasks not included',
  },
]

export const highlights = [
  {
    title: 'Concept Branding Projects',
    description: 'Identity and logo concept explorations created to demonstrate style direction and process.',
    image: siteAsset('/images/card-hl-brand-01.jpg'),
  },
  {
    title: 'Responsive Page Builds',
    description: 'Multi-section layouts designed and coded to adapt cleanly across screen sizes.',
    image: siteAsset('/images/card-hl-web-01.jpg'),
  },
  {
    title: 'Short-Form Video Concepts',
    description: 'Reel and Short concepts showing pacing, captions and motion-led editing.',
    image: siteAsset('/images/card-hl-video-01.jpg'),
  },
  {
    title: 'Content Calendar Concepts',
    description: 'Sample monthly content plans showing how a consistent brand presence could be structured.',
    image: siteAsset('/images/card-hl-calendar-01.jpg'),
  },
]
