import LegalPage from '@/components/LegalPage/LegalPage';

export const metadata = {
  title: "Terms & Conditions",
  alternates: { canonical: '/terms-and-conditions' },
};

const sections = [
  {
    heading: "Use of this website",
    text: "This website provides general information about the firm and its services. Use it lawfully and do not attempt to disrupt it or gain unauthorised access.",
  },
  {
    heading: "No engagement created",
    text: "Visiting the website or sending an enquiry does not create a professional engagement. An engagement begins only when its terms are agreed in writing.",
  },
  {
    heading: "Content and ownership",
    text: "Text, design and other material may not be reproduced without permission, except as law allows. Photographs remain subject to their respective licences.",
  },
  {
    heading: "Governing law",
    text: "These terms are governed by the laws of [country], and disputes fall under the courts of [city].",
  },
];

export default function TermsPage() {
  return <LegalPage title={"Terms & Conditions"} sections={sections} />;
}
