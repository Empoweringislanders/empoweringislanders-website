import { getPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    { text: 'About', href: getPermalink('/about') },
    { text: 'Our work', href: getPermalink('/programs') },
    { text: 'Lubya School', href: getPermalink('/lubya-school') },
    { text: 'Gallery', href: getPermalink('/gallery') },
    { text: 'Contact', href: getPermalink('/contact') },
  ],
  actions: [{ text: 'Support us', href: getPermalink('/contact#form') }],
};

export const footerData = {
  links: [
    {
      title: 'Our work',
      links: [
        { text: 'Health outreach', href: getPermalink('/programs#health') },
        { text: 'Clean water & irrigation', href: getPermalink('/programs#water') },
        { text: 'Farming education', href: getPermalink('/programs#farms') },
        { text: 'Job skills', href: getPermalink('/programs#skills') },
        { text: 'Family history', href: getPermalink('/programs#family-history') },
      ],
    },
    {
      title: 'Projects',
      links: [{ text: 'Lubya Island School', href: getPermalink('/lubya-school') }],
    },
    {
      title: 'Organization',
      links: [
        { text: 'About us', href: getPermalink('/about') },
        { text: 'Gallery', href: getPermalink('/gallery') },
        { text: 'Contact', href: getPermalink('/contact') },
        { text: 'Support our work', href: getPermalink('/contact#form') },
      ],
    },
  ],
  secondaryLinks: [{ text: 'Privacy Policy', href: getPermalink('/privacy') }],
  socialLinks: [
    { ariaLabel: 'TikTok', icon: 'tabler:brand-tiktok', href: 'https://www.tiktok.com/@empowering.island' },
  ],
  footNote: `© ${new Date().getFullYear()} Empowering Islanders · Buvuma District, Uganda · <a class="underline" href="mailto:empoweringislanderslimited@gmail.com">empoweringislanderslimited@gmail.com</a> · <a class="underline" href="tel:+256704391939">+256 704 391939</a>`,
};
