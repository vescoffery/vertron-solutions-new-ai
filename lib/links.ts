export const SHOP = 'https://vertronsolutions.myshopify.com'

export const LINKS = {
  shopify: SHOP,
  gumroad: 'https://vertronsolutions.gumroad.com',
  facebook: 'https://www.facebook.com/profile.php?id=61598478500335',
  youtubeChannel: 'https://www.youtube.com/@VertronSolutions',
  doneForYou: `${SHOP}/products/done-for-you-missed-call-text-back-setup`,
  doneForYouPage: `${SHOP}/pages/done-for-you`,
  carePlan: `${SHOP}/products/automation-care-plan-monthly`,
  diyKit: `${SHOP}/products/missed-call-text-back-kit-for-home-service-pros-n8n-twilio`,
  quoteFollowUp: `${SHOP}/products/quote-follow-up-and-reactivation-sequence-pack-n8n-twilio`,
  speedToLead: `${SHOP}/products/speed-to-lead-agent-kit-n8n-twilio`,
  allProducts: `${SHOP}/collections/all-products`,
  email: 'mailto:vertronsolutionsllc@gmail.com',
  tutorial: 'https://www.youtube.com/watch?v=TtKzue2olVM',
  tutorialEmbed: 'https://www.youtube-nocookie.com/embed/TtKzue2olVM',
} as const

export const EMAIL_ADDRESS = 'vertronsolutionsllc@gmail.com'

export const SOCIALS = [
  { name: 'Shopify Store', label: 'Vertron Solutions on Shopify', href: LINKS.shopify, icon: 'shopify' },
  { name: 'Gumroad', label: 'Vertron Solutions on Gumroad', href: LINKS.gumroad, icon: 'gumroad' },
  { name: 'Facebook', label: 'Vertron Solutions on Facebook', href: LINKS.facebook, icon: 'facebook' },
  { name: 'YouTube', label: 'Vertron Solutions on YouTube', href: LINKS.youtubeChannel, icon: 'youtube' },
] as const

export const TRADES = [
  { name: 'HVAC', slug: 'hvac', blurb: 'Heating and cooling calls during peak season and after-hours no-heat calls.' },
  { name: 'Plumbing', slug: 'plumbing', blurb: 'Burst pipes and leak calls that come in while you are under a sink.' },
  { name: 'Electrical', slug: 'electrical', blurb: 'Panel and wiring jobs where you cannot safely stop to answer the phone.' },
  { name: 'Roofing', slug: 'roofing', blurb: 'Storm-season calls and estimate requests while you are up on a roof.' },
  { name: 'General Contractors', slug: 'general-contractor', blurb: 'Project inquiries and quote requests that arrive while you are on site.' },
  { name: 'Landscaping', slug: 'landscaping', blurb: 'Lawn care and landscaping estimate requests during your busy season.' },
] as const

export const tradeUrl = (slug: string) => `${SHOP}/collections/${slug}-automation`

export const SERVICE_AREA = ['Charlotte', 'Rock Hill', 'York', 'Clover']
