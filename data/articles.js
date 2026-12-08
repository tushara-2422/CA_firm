/**
 * Local article store. Replace with your CMS in lib/insights.js.
 * Articles marked status: 'draft' show a review notice and are hidden from search engines.
 */
export const articles = [
  {
    slug: 'gst-compliance-requirements-for-businesses',
    title: 'Important GST Compliance Requirements for Businesses',
    category: 'GST',
    excerpt: 'The recurring obligations a GST-registered business should plan for, from invoicing to reconciliation.',
    image: 'gst',
    publishedAt: null,
    status: 'draft',
    body: [
      { heading: 'Keep registration details current', text: 'Check that your registered business details, places of business and authorised signatories reflect your present operations, and amend them when they change.' },
      { heading: 'Invoice correctly', text: 'Confirm that invoices carry the particulars the law requires, apply the appropriate rate and classification, and follow any e-invoicing obligation that applies to your business.' },
      { heading: 'File and pay on schedule', text: 'Identify which returns apply to you and their current due dates on the official GST portal. Maintain a compliance calendar with internal cut-off dates.' },
      { heading: 'Reconcile regularly', text: 'Match sales, purchases and input tax credit between your books and the portal. Resolving differences each period is easier than doing so at year end.' },
    ],
  },
  {
    slug: 'income-tax-return-filing-guide',
    title: 'Income Tax Return Filing: A Practical Guide',
    category: 'Income Tax',
    excerpt: 'How to organise your information before filing and what to check before you submit.',
    image: 'incomeTax',
    publishedAt: null,
    status: 'draft',
    body: [
      { heading: 'Gather your records', text: 'Collect income statements, tax deduction statements, bank statements, investment proofs and details of any asset sales.' },
      { heading: 'Compare with official statements', text: 'Review the tax information available in your income tax portal account and investigate differences before filing.' },
      { heading: 'Choose the right form and regime', text: 'The applicable return form and tax regime depend on your circumstances and the rules for the relevant year. Confirm both before preparing the return.' },
      { heading: 'Submit and verify', text: 'File within the due date, complete the verification step and keep the acknowledgement with your working papers.' },
    ],
  },
  {
    slug: 'private-limited-company-compliance-checklist',
    title: 'Private Limited Company Compliance Checklist',
    category: 'Corporate Compliance',
    excerpt: 'A working outline of the records, meetings and filings that directors should keep in view.',
    image: 'companyCompliance',
    publishedAt: null,
    status: 'draft',
    body: [
      { heading: 'Meetings and minutes', text: 'Schedule board and members’ meetings as the law requires and record minutes promptly.' },
      { heading: 'Statutory registers', text: 'Maintain registers of members, directors and other required records, updating them when changes occur.' },
      { heading: 'Accounts and audit', text: 'Close the books, prepare financial statements and complete the statutory audit in time for approval.' },
      { heading: 'Filings', text: 'Confirm which annual and event-based filings apply with the Registrar of Companies, along with tax filings, and check current due dates.' },
    ],
  },
];
