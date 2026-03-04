import { HeroSection } from "@/components/HeroSection";

export default function Home() {
  return (
    <main>
      <HeroSection
        heading="Build something great"
        subheading="A fast, responsive hero section built with Next.js and CSS Modules."
        ctaLabel="Get started"
        ctaHref="#"
      />
    </main>
  );
}
