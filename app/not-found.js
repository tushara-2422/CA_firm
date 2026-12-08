import PageHero from '@/components/PageHero/PageHero';
import Button from '@/components/ui/Button';

export default function NotFound() {
  return (
    <>
      <PageHero title="Page not found" intro="The address may be incorrect, or the page may have moved." />
      <div className="container section">
        <Button href="/" variant="navy">
          Return to Home
        </Button>
      </div>
    </>
  );
}
