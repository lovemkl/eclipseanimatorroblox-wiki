import { legalMetadata } from "@/lib/legal-metadata";
const pageMetadata = {"title": "Copyright", "description": "Find copyright ownership details and how to report a rights concern."};
import { LegalPage } from "@/components/legal-page";

export default function CopyrightPage() {
  return (
    <LegalPage title="Copyright">
      <p>Eclipse Animator is the work of its independent developers. Roblox and all related marks are property of Roblox Corporation. This independent fan wiki is not affiliated with or endorsed by either.</p>
      <p>This wiki is a non-official fan implementation for educational and guide presentation purposes.</p>
      <p>If you own rights to content displayed here and have a concern, please contact the site operator for review.</p>
    </LegalPage>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { ...pageMetadata, ...legalMetadata("/copyright", locale) };
}
