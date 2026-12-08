/**
 * Only publish services your firm is authorised and qualified to provide.
 * "layout" controls the block style on the landing page: image | navy | paper.
 */
export const services = [
  {
    slug: 'accounting-bookkeeping',
    title: 'Accounting & Bookkeeping',
    summary: 'Orderly books and clear reports that show where your business stands.',
    items: ['Financial statement preparation', 'Bookkeeping', 'Financial reporting', 'Account reconciliation'],
    layout: 'image',
    image: 'accounting',
    icon: 'ledger',
  },
  {
    slug: 'taxation',
    title: 'Taxation Services',
    summary: 'Filing, planning and representation support for direct and indirect taxes.',
    items: ['Income tax return filing', 'GST registration and returns', 'Tax planning', 'Tax assessment support'],
    layout: 'navy',
    icon: 'tax',
  },
  {
    slug: 'audit-assurance',
    title: 'Audit & Assurance',
    summary: 'Independent examination that strengthens confidence in financial information.',
    items: ['Statutory audit', 'Internal audit', 'Tax audit', 'Financial due diligence'],
    layout: 'paper',
    icon: 'audit',
  },
  {
    slug: 'business-financial-advisory',
    title: 'Business & Financial Advisory',
    summary: 'Considered analysis to support planning, funding and performance decisions.',
    items: ['Financial planning', 'Business advisory', 'Financial projections', 'Business performance analysis'],
    layout: 'image',
    image: 'advisory',
    icon: 'advisory',
  },
  {
    slug: 'business-registration',
    title: 'Business Registration',
    summary: 'Help choosing a structure and completing the formalities to begin.',
    items: ['Private limited company incorporation', 'LLP registration', 'Partnership registration', 'Startup compliance support'],
    layout: 'paper',
    icon: 'registration',
  },
  {
    slug: 'corporate-compliance',
    title: 'Corporate Compliance',
    summary: 'Keeping filings, records and statutory obligations in good order.',
    items: ['ROC filings', 'Annual compliance', 'Corporate documentation', 'Regulatory support'],
    layout: 'image',
    image: 'compliance',
    icon: 'compliance',
  },
];

export const getService = (slug) => services.find((service) => service.slug === slug);
