import sqHome from '../assets/work/sadaqua-home.webp'
import stDesktop from '../assets/work/staffora-desktop.webp'
import opDesktop from '../assets/work/oneplace-desktop.webp'
import thfDesktop from '../assets/work/thfcocoa-desktop.webp'
import allDesktop from '../assets/work/allhour-desktop.webp'
import eduDesktop from '../assets/work/eduspline-desktop.webp'
// Portrait shown in the hero. To change it, replace this file.
import photo from '../assets/photo/AdelekeEniitanYetunde.png'

// Everything personal lives here, so updating the site means editing one file.
export const profile = {
  name: 'Adeleke Eniitan',
  initials: 'AE',
  role: 'Frontend Developer',
  location: 'Ibadan, Nigeria',
  email: 'eniitanyetunde@gmail.com',
  github: 'https://github.com/eniitanadeleke',
  linkedin: 'https://www.linkedin.com/in/adeleke-eniitan-12959b335/',
  cv: `${import.meta.env.BASE_URL}Adeleke-Eniitan-CV.pdf`,
  formspree: 'https://formspree.io/f/mwvjwnva',
  now: 'Frontend Developer at Tiva Creative',
  photo,
}

// Top section of the home page. `highlight` is the part of the headline set on the accent colour.
export const hero = {
  badge: 'Open to frontend roles · Ibadan, Nigeria · Remote',
  headline: 'I turn designs into web apps',
  highlight: 'people actually use.',
  intro:
    'Frontend developer building fast, responsive React and Next.js products for businesses in property, agriculture, retail, HR and non-profit giving. From Figma to tested release.',
  primary: { label: 'View my work', href: '#work' },
  secondary: { label: 'Get in touch', href: '#contact' },
  codeTag: '<Build ship="fast" />',
  current: { label: 'Currently', role: 'Frontend Developer', company: 'Flixride Technologies Limited' },
}

// The dark strip under the hero.
export const techStrip = ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'REST APIs', 'Real-time & Maps', 'Technical SEO']

// Section anchors shown in the top navigation.
export const nav = [
  { href: '#work', label: 'Work' },
  { href: '#experience', label: 'Experience' },
  { href: '#skills', label: 'Skills' },
  { href: '#contact', label: 'Contact' },
]

export const work = {
  eyebrow: '01 / Selected work',
  title: 'Problems solved, shipped to the web.',
  lede: 'Each project starts with a business problem. Here is what I built and what changed for the client.',
}

// Project cards. `image` is a desktop screenshot unless `phone` is true,
// in which case it is shown as a single phone screen.
export const projects = [
  {
    id: 'sadaqua',
    category: 'Giving platform',
    status: 'In progress',
    name: 'Sadaqua',
    summary:
      'Givers need to trust a cause before they give. I built the mobile-first frontend for admin-verified requests, on a service layer so the backend plugs in without touching a screen.',
    stack: ['Next.js', 'React', 'CSS Modules'],
    href: 'https://sadaqua.vercel.app/',
    image: sqHome,
    phone: true,
  },
  {
    id: 'staffora',
    category: 'HR consulting',
    status: 'Live',
    name: 'Staffora Global',
    summary:
      'Built to be found: per-page SEO, a sitemap and structured data from launch, plus lead forms with an email fallback so no enquiry is ever lost.',
    stack: ['Next.js', 'TypeScript', 'Motion'],
    href: 'https://staffora-gilt.vercel.app/',
    image: stDesktop,
  },
  {
    id: 'oneplace',
    category: 'Commercial property',
    status: 'Client build',
    name: 'One Place Properties',
    summary:
      'Turned a static brochure into a searchable property platform: shareable filters in the URL, saved listings and booking forms that pre-select the right space.',
    stack: ['React', 'Vite', 'React Router'],
    href: 'https://github.com/eniitanadeleke/oneplace',
    image: opDesktop,
  },
  {
    id: 'thf',
    category: 'Agro-processing',
    status: 'Live',
    name: 'THF Cocoa',
    summary:
      'One site, two audiences: separate paths for shoppers and B2B buyers, with WhatsApp enquiries that tag every lead by intent for the sales team.',
    stack: ['React', 'Vite', 'React Router'],
    href: 'https://thfcocoa.com/',
    image: thfDesktop,
  },
  {
    id: 'allhours',
    category: 'Retail & pharmacy',
    status: 'Live',
    name: 'All Hours',
    summary:
      'Sends four partner types (shop owners, franchisees, suppliers and funders) down the right path from the very first screen.',
    stack: ['React', 'Vite', 'React Router'],
    href: 'https://allhour.vercel.app/',
    image: allDesktop,
  },
  {
    id: 'eduspline',
    category: 'EdTech · Team project',
    status: 'Live',
    name: 'Eduspline',
    summary:
      'Helps schools act before a student drops out: role-based dashboards, CSV student upload and risk indicators from a live prediction model.',
    stack: ['React', 'Context API', 'REST API'],
    href: 'https://eduspline-frontend-p95d.onrender.com/',
    image: eduDesktop,
  },
]

export const skills = [
  { group: 'Languages', items: ['JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'] },
  { group: 'Frameworks', items: ['React', 'Next.js (App Router)', 'Tailwind CSS', 'CSS Modules', 'React Router', 'Context API', 'Motion'] },
  {
    group: 'Engineering',
    items: ['Responsive layouts', 'Reusable components', 'REST API integration', 'Authentication & role-based routing', 'State management', 'Cross-browser testing'],
  },
  { group: 'Quality', items: ['Manual & end-to-end QA', 'Test case writing', 'Bug reporting', 'Regression checks', 'Reviewing AI-generated code'] },
  { group: 'Web', items: ['Technical SEO', 'Structured data', 'Accessibility checks', 'Performance-minded builds'] },
  { group: 'Tools', items: ['Git & GitHub', 'Vercel', 'Vite', 'GitHub Copilot', 'Claude'] },
]

export const experienceIntro = {
  eyebrow: '02 / Experience',
  title: 'Where I’ve built.',
  note: 'Trained through the Tech4Dev Women Techsters Fellowship (Software Development, Frontend), 2024 to 2025.',
}

export const experience = [
  {
    period: 'Dec 2026 – Present',
    company: 'Flixride Technologies Limited',
    role: 'Frontend Developer',
    summary:
      'Scaffolding the frontend of a ride-hailing platform from a 36-screen Figma design, integrating it with the backend API and live map tracking for riders, drivers and admins.',
  },
  {
    // TODO: replace [Start] with the month and year you joined Tiva Creative.
    period: '[Start] – Dec 2026',
    company: 'Tiva Creative',
    role: 'Frontend Developer',
    summary:
      'Delivered client websites across property, agriculture, retail, HR and non-profit, from brief to tested build, with SEO and lead capture built in.',
  },
  {
    period: '2021 – 2023',
    company: 'Lufemos Consults',
    role: 'Frontend Developer',
    summary:
      'Built responsive React interfaces for consulting clients, tested across browsers and devices before every release.',
  },
]
