// Site-wide settings (replaces the old `site_settings` table).
// Edit these values directly — no admin panel needed.
export const site = {
  url: 'https://amrizal.site',
  name: 'Amrizal Nahar',
  author: 'Amrizal Nahar',
  seoTitle: 'Amrizal Nahar — System Analyst & Builder',
  description:
    'Portfolio dan blog Amrizal Nahar, System Analyst & Builder. Temukan artikel, studi kasus, dan proyek seputar analisis sistem, pengembangan aplikasi, serta teknologi informasi.',
  descriptionEn:
    'Portfolio and blog of Amrizal Nahar, System Analyst & Builder. Articles, case studies and projects on systems analysis, application development and information technology.',
  keywords: ['System Analyst', 'Business Analyst', 'Laravel', 'Portfolio', 'Amrizal Nahar'],
  ogImage: '/images/og-default.jpg',

  contact: {
    email: 'zalamri26@gmail.com',
    whatsapp: '+6282242458078',
    github: 'amrizalnahar',
    linkedin: 'muhamad-amrizal-nahar-143374170',
    location: 'Pemalang, Jawa Tengah, Indonesia',
  },

  // Google Analytics 4 measurement ID, e.g. 'G-XXXXXXX'. Leave empty to disable.
  ga4: '',
};

export const links = {
  email: `mailto:${site.contact.email}`,
  whatsapp: `https://wa.me/${site.contact.whatsapp.replace(/[^0-9]/g, '')}`,
  github: `https://github.com/${site.contact.github}`,
  linkedin: `https://linkedin.com/in/${site.contact.linkedin}`,
};
