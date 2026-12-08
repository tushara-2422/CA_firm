import LegalPage from '@/components/LegalPage/LegalPage';

export const metadata = {
  title: "Disclaimer",
  alternates: { canonical: '/disclaimer' },
};

const sections = [
  {
    heading: "General information only",
    text: "Nothing on this website is professional advice. Obtain advice specific to your circumstances before acting or refraining from action.",
  },
  {
    heading: "Accuracy",
    text: "Laws, rates and due dates change. We do not warrant that all content is complete or current and accept no liability for reliance on it, to the extent law permits.",
  },
  {
    heading: "Professional regulation",
    text: "This website is provided for information at the visitor’s own request and is not intended as advertisement or solicitation. [Confirm wording against the rules of your professional institute.]",
  },
  {
    heading: "External links",
    text: "Links to other websites are provided for convenience. We are not responsible for their content or practices.",
  },
];

export default function DisclaimerPage() {
  return <LegalPage title={"Disclaimer"} sections={sections} />;
}
