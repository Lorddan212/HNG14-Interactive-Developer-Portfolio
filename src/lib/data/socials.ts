export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export const CONTACT_EMAIL = 'jegbefumhendaniel@gmail.com';
export const WHATSAPP_NUMBER = '+234 8109368514';
export const WHATSAPP_URL =
  'https://wa.me/2348109368514?text=Hello%20Daniel%2C%20I%20would%20like%20to%20discuss%20a%20project.';

export const socials: SocialLink[] = [
  {
    label: 'GitHub',
    href: 'https://github.com/Lorddan212',
    handle: '@Lorddan212'
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/daniel-jegbefumhen-944aa9156/',
    handle: 'Daniel Jegbefumhen'
  },
  {
    label: 'Email',
    href: `mailto:${CONTACT_EMAIL}`,
    handle: CONTACT_EMAIL
  },
  {
    label: 'WhatsApp',
    href: WHATSAPP_URL,
    handle: WHATSAPP_NUMBER
  }
];
