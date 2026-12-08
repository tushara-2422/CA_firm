/**
 * Every photograph on the site, in one place.
 * Source: Unsplash (https://unsplash.com/license). To use your own photography,
 * put files in /public/images and change "src" to "/images/your-file.jpg".
 * Check the alt text whenever you swap a photograph.
 */
const unsplash = (id, width = 1800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=90`;

export const images = {
  hero: {
    src: unsplash('photo-1497366811353-6870744d04b2', 2000),
    alt: 'Corporate office interior with a long table and chairs',
    credit: 'Nastuh Abootalebi',
  },
  about: {
    src: unsplash('photo-1542744173-8e7e53415bb0'),
    alt: 'A presenter speaking to colleagues seated at a table with laptops',
    credit: 'Campaign Creators',
  },
  accounting: {
    src: unsplash('photo-1554224155-6726b3ff858f', 1400),
    alt: 'A person holding a financial document beside a pen and calculator',
    credit: 'Kelly Sikkema',
  },
  advisory: {
    src: unsplash('photo-1758873271772-6bbc792c1514', 1600),
    alt: 'Two colleagues discussing charts on a laptop screen',
    credit: 'Vitaly Gariev',
  },
  compliance: {
    src: unsplash('photo-1450101499163-c8848c66ca85', 1400),
    alt: 'A person writing on a document at a desk',
    credit: 'Scott Graham',
  },
  why: {
    src: unsplash('photo-1497366754035-f200968a6e72', 1400),
    alt: 'Office hallway between glass-panelled doors',
    credit: 'Nastuh Abootalebi',
  },
  gst: {
    src: unsplash('photo-1583521214690-73421a1829a9', 1400),
    alt: 'Stacks of paper documents and file folders',
    credit: 'Wesley Tingey',
  },
  incomeTax: {
    src: unsplash('photo-1709880945165-d2208c6ad2ec', 900),
    alt: 'A calculator on a table next to a laptop',
    credit: 'Jakub Żerdzicki',
  },
  companyCompliance: {
    src: unsplash('photo-1521791055366-0d553872125f', 900),
    alt: 'A person writing on white paper',
    credit: 'Cytonn Photography',
  },
  heroPortrait: {
    src: unsplash('photo-1573497019236-17f8177b81e8', 1000),
    alt: 'A smiling professional seated in a bright glass-walled office',
    credit: 'Christina @ wocintechchat.com',
  },
  clientMeeting: {
    src: unsplash('photo-1600880292203-757bb62b4baf', 900),
    alt: 'Two colleagues celebrating at a desk covered with documents and a laptop',
    credit: 'Austin Distel',
  },
  /* Placeholder faces for the "Get to know us" card: replace with your own team photographs. */
  avatars: [
    { src: unsplash('photo-1560250097-0b93528c311a', 160), alt: '' },
    { src: unsplash('photo-1500648767791-00dcc994a43e', 160), alt: '' },
    { src: unsplash('photo-1494790108377-be9c29b29330', 160), alt: '' },
  ],
  architecture: {
    src: unsplash('photo-1486406146926-c627a92ad1ab', 2000),
    alt: '',
    credit: 'Sean Pollock',
  },

  /* One photograph per service row on the landing page */
  serviceAccounting: {
    src: unsplash('photo-1556155092-490a1ba16284', 1200),
    alt: 'A person working on accounting software on a laptop',
  },
  serviceTaxation: {
    src: unsplash('photo-1554224154-26032ffc0d07', 1200),
    alt: 'A tax form on a desk beside a calculator and a cup of coffee',
  },
  serviceAudit: {
    src: unsplash('photo-1434626881859-194d67b2b86f', 1200),
    alt: 'Printed financial reports with charts being reviewed on a desk',
  },
  serviceAdvisory: {
    src: unsplash('photo-1460925895917-afdab827c52f', 1200),
    alt: 'A laptop showing business performance charts',
  },
  serviceRegistration: {
    src: unsplash('photo-1551836022-d5d88e9218df', 1200),
    alt: 'A professional taking notes during a client meeting',
  },
  serviceCompliance: {
    src: unsplash('photo-1517245386807-bb43f82c33c4', 1200),
    alt: 'Colleagues discussing records over a notebook and laptop',
  },

  /* Industries section, keyed by the "icon" value in data/content.js */
  industries: {
    startup: { src: unsplash('photo-1556761175-b413da4baf72', 900), alt: 'A small team working at desks in a startup office' },
    tech: { src: unsplash('photo-1518770660439-4636190af475', 900), alt: 'Close-up of a computer circuit board' },
    factory: { src: unsplash('photo-1504917595217-d4dc5ebe6122', 900), alt: 'Sparks flying from metalwork in a factory' },
    health: { src: unsplash('photo-1576091160399-112ba8d25d1d', 900), alt: 'A doctor in a white coat using a phone' },
    estate: { src: unsplash('photo-1560518883-ce09059eeffa', 900), alt: 'House keys beside a small model house' },
    retail: { src: unsplash('photo-1441986300917-64674bd600d8', 900), alt: 'Clothing and goods on shelves in a shop' },
    professional: { src: unsplash('photo-1521791136064-7986c2920216', 900), alt: 'Two professionals shaking hands' },
    sme: { src: unsplash('photo-1556742049-0cfed4f6a45d', 900), alt: 'A customer paying by phone at a small shop counter' },
  },

  /* Closing call-to-action banner */
  ctaProfessional: {
    src: unsplash('photo-1507679799987-c73779587ccf', 700),
    alt: 'A professional in a dark suit buttoning his jacket',
  },
  ctaCalculator: {
    src: unsplash('photo-1554224155-8d04cb21cd6c', 600),
    alt: 'A hand holding a phone calculator over paperwork',
  },
};
