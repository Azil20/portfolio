export const EMAIL = 'azilmohamed@outlook.com';
export const PHONE = '+212 689 448 142';
export const PHONE_HREF = 'tel:+212689448142';
export const GITHUB_URL = 'https://github.com/Azil20';
export const LINKEDIN_URL = 'https://www.linkedin.com/in/mohamed-azil-3b303b365/';

export const CV = {
  en: { href: '/CV_Mohamed_Azil_EN.pdf', download: 'CV_Mohamed_AZIL_EN.pdf' },
  fr: { href: '/CV_Mohamed_Azil_FR.pdf', download: 'CV_Mohamed_AZIL_FR.pdf' }
} as const;

export const CERTIFICATIONS = [
  { id: 'db', code: '1Z0-1195-26' },
  { id: 'cloud', code: '1Z0-1122-26' }
] as const;

/** Age on a given day for someone born on June 10, 2004. */
export function getAge(today = new Date()): number {
  const beforeBirthday = today.getMonth() < 5 || (today.getMonth() === 5 && today.getDate() < 10);
  return today.getFullYear() - 2004 - (beforeBirthday ? 1 : 0);
}
