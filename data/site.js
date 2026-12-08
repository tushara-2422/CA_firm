/**
 * Firm-wide details. Replace every value in [square brackets] before launch.
 */
export const site = {
  name: 'Auditaholic',
  shortName: 'Auditaholic',
  monogram: 'A',
  descriptor: 'Chartered Accountants',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  description:
    'Accounting, taxation, audit and financial advisory solutions for businesses and individuals.',
  contact: {
    addressLines: ['[Office number, building name]', '[Street, area]', '[City, State, PIN code]'],
    phone: '+91 91234 56708',
    email: 'caqueries@co.com',
    hours: [
      { days: 'Monday to Friday', time: '[00:00 – 00:00]' },
      { days: 'Saturday', time: '[00:00 – 00:00]' },
      { days: 'Sunday', time: 'Closed' },
    ],
    // Paste the "Embed a map" src URL from Google Maps to show the live map.
    mapEmbedUrl: '',
  },
};

export const navigation = [
  { label: 'Home', id: 'home' },
  { label: 'About Us', id: 'about' },
  { label: 'Services', id: 'services' },
  { label: 'Industries', id: 'industries' },
  { label: 'Contact', id: 'contact' },
];

/**
 * Set a value to a number (for example 12) and it counts up on scroll.
 * While it is null the placeholder text is shown. Publish verified figures only.
 */
export const statistics = [
  { value: null, placeholder: 'XX', suffix: '+', label: 'Years of Experience' },
  { value: null, placeholder: 'XXX', suffix: '+', label: 'Clients Served' },
  { value: null, placeholder: 'XX', suffix: '+', label: 'Industries Served' },
  { value: null, placeholder: 'XX', suffix: '+', label: 'Professional Services' },
];

/** Show or hide items that may be restricted by your professional regulator. */
export const features = {
  showStatistics: true,
  showConsultationCta: true,
};
