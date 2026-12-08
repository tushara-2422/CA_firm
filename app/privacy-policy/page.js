import LegalPage from '@/components/LegalPage/LegalPage';

export const metadata = {
  title: "Privacy Policy",
  alternates: { canonical: '/privacy-policy' },
};

const sections = [
  {
    heading: "Information we collect",
    text: "When you send an enquiry we collect your name, email address, phone number, company name if given, the service you select and your message. Our hosting provider may also record technical data such as IP address.",
  },
  {
    heading: "How we use it",
    text: "We use enquiry details to respond to you, assess your requirement and keep appropriate records. We do not sell personal information.",
  },
  {
    heading: "Sharing and storage",
    text: "Information is shared only with service providers that help us run the website and communications, or where law or professional obligations require it. [State providers, storage location and retention period.]",
  },
  {
    heading: "Your choices",
    text: "You may ask to access, correct or erase your personal information, or withdraw consent, by writing to [privacy contact email]. [Add grievance officer details and any rights required by applicable data protection law.]",
  },
];

export default function PrivacyPolicyPage() {
  return <LegalPage title={"Privacy Policy"} sections={sections} />;
}
