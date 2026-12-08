export type SocialPlatform = 'website' | 'facebook' | 'youtube';

export interface SocialLink {
  id: string;
  platform: SocialPlatform;
  label: string;
  /** Leave as null until the official URL is approved; the icon is then shown as "awaiting approval". */
  href: string | null;
}

export interface FooterContact {
  email: string;
  phone: string;
  address: string;
}

export const footerContact: FooterContact = {
  email: 'omi.jafprovince@gmail.com',
  phone: '+94 77 722 0182',
  address: '657/1 Hospital Road, Jaffna',
};

export const socialLinks: SocialLink[] = [
  { id: 'omi-website', platform: 'website', label: 'OMI Jaffna website', href: 'https://omijaffna.com' },
  // TODO: add the approved official URLs before launch.
  { id: 'omi-facebook', platform: 'facebook', label: 'OMI Jaffna on Facebook', href: null },
  { id: 'omi-youtube', platform: 'youtube', label: 'OMI Jaffna on YouTube', href: null },
];
