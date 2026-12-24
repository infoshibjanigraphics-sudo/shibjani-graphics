/** Public business details. Add the remaining details when they are ready. */
export const siteContact = {
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ?? '',
  whatsapp: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? '917735332437').replace(/\\D/g, ''),
  location: process.env.NEXT_PUBLIC_BUSINESS_LOCATION?.trim() ?? '',
  website: process.env.NEXT_PUBLIC_SITE_URL?.trim() ?? '',
  instagram: process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() ?? '',
  facebook: process.env.NEXT_PUBLIC_FACEBOOK_URL?.trim() ?? '',
  linkedin: process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() ?? '',
  youtube: process.env.NEXT_PUBLIC_YOUTUBE_URL?.trim() ?? '',
}
