import { legalMetadata } from "@/lib/legal-metadata";
const pageMetadata = {"title": "About", "description": "Learn about this independent fan wiki, its purpose and editorial approach."};
import { LegalPage } from "@/components/legal-page";

export default function AboutPage() {
  return (
    <LegalPage title="About">
      <p>Eclipse Animator Wiki is an independent fan-built wiki covering the Roblox Studio animation plugin — the free-claim window, the install and setup, the IK workflow and the comparisons, written from use and updated as the plugin evolves.</p>
      <p>From the claim mechanics to the Moon Animator comparison, this wiki follows the plugin from launch day so every animator's first session goes smoothly.</p>
    </LegalPage>
  );
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return { ...pageMetadata, ...legalMetadata("/about", locale) };
}
