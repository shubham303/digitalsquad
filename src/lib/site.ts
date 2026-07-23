/**
 * Central site configuration — navigation, services, contact data.
 * Extracted from the original Webflow build.
 */

export const SITE = {
  name: 'Digital Squad',
  tagline: 'Singapore Digital Marketing and AI Agency',
  description:
    'Digital Squad is an award-winning digital marketing agency in Singapore. Services include SEO, Google Ads, Social Media Marketing, AI development and consultancy.',
  email: 'hello@digitalsquad.com.sg',
  phone: '+65 3158 7220',
  address: 'Singapore',
  url: 'https://digitalsquad.com.sg',
  social: {
    facebook: 'https://www.facebook.com/digitalsquadNZ',
    instagram: 'https://www.instagram.com/digitalsquad.co/',
    linkedin: 'https://www.linkedin.com/company/digital-squad-au/posts/?feedView=all',
  },
} as const

/** Services mega-menu columns — mirrors the Webflow mega-menu. */
export const SERVICES_MENU: MenuColumn[] = [
  {
    heading: 'Performance Marketing',
    links: [
      { label: 'SEO', href: '/services/seo-agency-singapore' },
      { label: 'AI SEO', href: '/services/ai-seo-agency-singapore' },
      { label: 'Digital Marketing', href: '/services/digital-marketing-agency-singapore' },
      { label: 'Google Ads', href: '/services/google-ads-marketing-agency-singapore' },
      { label: 'Programmatic Advertising', href: '/services/programmatic-advertising-agency-singapore' },
      { label: 'LinkedIn Marketing', href: '/services/linkedin-marketing-agency-singapore' },
      { label: 'Social Media Marketing', href: '/services/social-media-marketing-agency-singapore' },
    ],
  },
  {
    heading: 'Strategy & Intelligence',
    links: [
      { label: 'Data Analytics', href: '/services/data-analytics-agency-singapore' },
      { label: 'Conversion Rate Optimisation', href: '/services/conversion-rate-optimisation-agency-singapore' },
      { label: 'E-Commerce / Shopify', href: '/services/shopify-ecommerce-marketing-agency-singapore' },
      { label: 'Content Marketing', href: '/services/content-marketing-agency-singapore' },
      { label: 'Branding & Communications', href: '/services/branding-communications-agency-singapore' },
      { label: 'AI Development & Consultancy', href: '/services/ai-development-consultancy-singapore' },
      { label: 'Digital Transformation', href: '/services/digital-transformation-consultancy-singapore' },
      { label: 'Marketing Automation', href: '/services/marketing-automation-agency-singapore' },
    ],
  },
  {
    heading: 'Industry Marketing',
    links: [
      { label: 'SaaS Marketing', href: '/services/saas-marketing-agency-singapore' },
      { label: 'Tech Marketing', href: '/services/tech-marketing-agency-singapore' },
      { label: 'Financial Services & Fintech', href: '/services/financial-services-fintech-marketing-agency-singapore' },
      { label: 'Real Estate Marketing', href: '/services/real-estate-marketing-agency-singapore' },
      { label: 'B2B Marketing', href: '/services/b2b-marketing-agency-singapore' },
      { label: 'Luxury Marketing', href: '/services/luxury-marketing-agency-singapore' },
      { label: 'Hotel Marketing', href: '/services/hotel-marketing-agency-singapore' },
      { label: 'Destination Marketing', href: '/services/destination-marketing-agency-singapore' },
      { label: 'Law Firm Marketing', href: '/services/law-firm-marketing-agency-singapore' },
      { label: 'Retreat Digital Marketing', href: '/services/retreat-digital-marketing-agency-singapore' },
      { label: 'Bali Digital Marketing', href: '/services/bali-digital-marketing-agency' },
    ],
  },
]

/** Industries mega-menu columns. */
export const INDUSTRIES_MENU: MenuColumn[] = [
  {
    heading: 'Technology',
    links: [
      { label: 'SaaS', href: '/services/saas-marketing-agency-singapore' },
      { label: 'Tech', href: '/services/tech-marketing-agency-singapore' },
      { label: 'B2B', href: '/services/b2b-marketing-agency-singapore' },
    ],
  },
  {
    heading: 'Finance & Professional',
    links: [
      { label: 'Financial Services & Fintech', href: '/services/financial-services-fintech-marketing-agency-singapore' },
      { label: 'Law Firms', href: '/services/law-firm-marketing-agency-singapore' },
      { label: 'Real Estate', href: '/services/real-estate-marketing-agency-singapore' },
    ],
  },
  {
    heading: 'Lifestyle & Travel',
    links: [
      { label: 'Luxury', href: '/services/luxury-marketing-agency-singapore' },
      { label: 'Hotels', href: '/services/hotel-marketing-agency-singapore' },
      { label: 'Destinations', href: '/services/destination-marketing-agency-singapore' },
      { label: 'Retreats', href: '/services/retreat-digital-marketing-agency-singapore' },
      { label: 'Bali', href: '/services/bali-digital-marketing-agency' },
    ],
  },
]

/** Interfaces for navigation. */
export interface NavItem {
  label: string
  href: string
  megaMenu?: {
    type: 'services' | 'industries'
    columns: MenuColumn[]
  }
}

export interface MenuColumn {
  heading: string
  links: { label: string; href: string; description?: string }[]
}

/** Primary navigation — top-level items shown in the header. */
export const NAV: NavItem[] = [
  {
    label: 'Services',
    href: '/services',
    megaMenu: { type: 'services', columns: SERVICES_MENU },
  },
  {
    label: 'Industries',
    href: '/industries',
    megaMenu: { type: 'industries', columns: INDUSTRIES_MENU },
  },
  { label: 'Work', href: '/case-studies' },
  { label: 'Resources', href: '/blogs' },
  { label: 'About', href: '/about' },
]

/** All 26 services — slugs used in the service detail route. */
export const ALL_SERVICES: { slug: string; title: string; category: string }[] = [
  { slug: 'seo-agency-singapore', title: 'SEO Agency Singapore', category: 'Performance Marketing' },
  { slug: 'ai-seo-agency-singapore', title: 'AI SEO Agency', category: 'Performance Marketing' },
  { slug: 'digital-marketing-agency-singapore', title: 'Digital Marketing Agency', category: 'Performance Marketing' },
  { slug: 'google-ads-marketing-agency-singapore', title: 'Google Ads Marketing', category: 'Performance Marketing' },
  { slug: 'programmatic-advertising-agency-singapore', title: 'Programmatic Advertising', category: 'Performance Marketing' },
  { slug: 'linkedin-marketing-agency-singapore', title: 'LinkedIn Marketing', category: 'Performance Marketing' },
  { slug: 'social-media-marketing-agency-singapore', title: 'Social Media Marketing', category: 'Performance Marketing' },
  { slug: 'data-analytics-agency-singapore', title: 'Data Analytics', category: 'Strategy & Intelligence' },
  { slug: 'conversion-rate-optimisation-agency-singapore', title: 'Conversion Rate Optimisation', category: 'Strategy & Intelligence' },
  { slug: 'shopify-ecommerce-marketing-agency-singapore', title: 'Shopify / E-Commerce', category: 'Strategy & Intelligence' },
  { slug: 'content-marketing-agency-singapore', title: 'Content Marketing', category: 'Strategy & Intelligence' },
  { slug: 'branding-communications-agency-singapore', title: 'Branding & Communications', category: 'Strategy & Intelligence' },
  { slug: 'ai-development-consultancy-singapore', title: 'AI Development & Consultancy', category: 'Strategy & Intelligence' },
  { slug: 'digital-transformation-consultancy-singapore', title: 'Digital Transformation', category: 'Strategy & Intelligence' },
  { slug: 'marketing-automation-agency-singapore', title: 'Marketing Automation', category: 'Strategy & Intelligence' },
  { slug: 'saas-marketing-agency-singapore', title: 'SaaS Marketing', category: 'Industry Marketing' },
  { slug: 'tech-marketing-agency-singapore', title: 'Tech Marketing', category: 'Industry Marketing' },
  { slug: 'financial-services-fintech-marketing-agency-singapore', title: 'Financial Services & Fintech', category: 'Industry Marketing' },
  { slug: 'real-estate-marketing-agency-singapore', title: 'Real Estate Marketing', category: 'Industry Marketing' },
  { slug: 'b2b-marketing-agency-singapore', title: 'B2B Marketing', category: 'Industry Marketing' },
  { slug: 'luxury-marketing-agency-singapore', title: 'Luxury Marketing', category: 'Industry Marketing' },
  { slug: 'hotel-marketing-agency-singapore', title: 'Hotel Marketing', category: 'Industry Marketing' },
  { slug: 'destination-marketing-agency-singapore', title: 'Destination Marketing', category: 'Industry Marketing' },
  { slug: 'law-firm-marketing-agency-singapore', title: 'Law Firm Marketing', category: 'Industry Marketing' },
  { slug: 'retreat-digital-marketing-agency-singapore', title: 'Retreat Digital Marketing', category: 'Industry Marketing' },
  { slug: 'bali-digital-marketing-agency', title: 'Bali Digital Marketing', category: 'Industry Marketing' },
]

/** All 11 case studies. */
export const ALL_CASE_STUDIES = [
  'ai-rudder', 'fonterra', 'insurediy', 'linear-land-surveying', 'msa-safety',
  'narrative-so', 'prolink', 'push-sg', 'sandvik-coromant', 'tally', 'unispace',
] as const

/** Footer link columns. */
export const FOOTER_COLUMNS: { heading: string; links: { label: string; href: string }[] }[] = [
  {
    heading: 'Services',
    links: [
      { label: 'SEO', href: '/services/seo-agency-singapore' },
      { label: 'Google Ads', href: '/services/google-ads-marketing-agency-singapore' },
      { label: 'Social Media Marketing', href: '/services/social-media-marketing-agency-singapore' },
      { label: 'Content Marketing', href: '/services/content-marketing-agency-singapore' },
      { label: 'Conversion Rate Optimisation', href: '/services/conversion-rate-optimisation-agency-singapore' },
      { label: 'Programmatic Advertising', href: '/services/programmatic-advertising-agency-singapore' },
      { label: 'Marketing Automation', href: '/services/marketing-automation-agency-singapore' },
      { label: 'Data Analytics', href: '/services/data-analytics-agency-singapore' },
      { label: 'AI Development & Consultancy', href: '/services/ai-development-consultancy-singapore' },
    ],
  },
  {
    heading: 'Company',
    links: [
      { label: 'About Digital Squad', href: '/about' },
      { label: 'Contact Us', href: '/contact-us' },
      { label: 'Insights & Articles', href: '/blogs' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Privacy Policy', href: '/privacy-policy' },
      { label: 'Terms of Service', href: '/terms-of-service' },
    ],
  },
  {
    heading: 'Regions',
    links: [
      { label: 'New Zealand', href: '/new-zealand' },
      { label: 'Indonesia', href: '/indonesia' },
    ],
  },
]

export const FOOTER_CONTACT = {
  email: SITE.email,
  social: SITE.social,
}
