import { Hero } from "@/components/sections/Hero";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { SolutionsPreview } from "@/components/sections/SolutionsPreview";
import { Differentials } from "@/components/sections/Differentials";
import { CtaSection } from "@/components/sections/CtaSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <SolutionsPreview />
      <Differentials />
      <CtaSection />
    </>
  );
}
