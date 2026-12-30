import { ContactHero } from '../components/contact/ContactHero';
import { ContactInfoCards } from '../components/contact/ContactInfoCards';
import { ContactEnquirySection } from '../components/contact/ContactEnquirySection';
import { ContactBulkBanner } from '../components/contact/ContactBulkBanner';

export function ContactPage() {
  return (
    <>
      <ContactHero />
      <ContactInfoCards />
      <ContactEnquirySection />
      <ContactBulkBanner />
    </>
  );
}
