import { legalMetadata } from "@/lib/legal-metadata";
const pageMetadata = {"title": "Terms of Service", "description": "Read the terms for using this independent fan wiki and its information."};
import { LegalPage } from "@/components/legal-page";

export default function TermsOfServicePage() {
  return (
    <LegalPage title="Terms of Service">
      <p>This site is an independent fan-made guide hub. Content is provided for informational and educational purposes only.</p>
      <p>Plugin availability, pricing and features change as the project evolves. Always verify with the official Roblox Creator Store listing and the plugin's community channels for the latest.</p>
      <p>By using this site, you agree not to misuse it, attempt unauthorized access, or present this fan wiki as an official plugin property. Users are responsible for complying with Roblox's terms and the plugin's license.</p>
    </LegalPage>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { ...pageMetadata, ...legalMetadata("/terms-of-service", locale) };
}
