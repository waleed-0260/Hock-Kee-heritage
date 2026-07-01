import { Hero } from "@/components/sections/hero";
import { OurStoryStrip } from "@/components/sections/our-story-strip";
import { MedanPasarHeritage } from "@/components/sections/medan-pasar-heritage";
import { SignatureItems } from "@/components/sections/signature-items";
import { MeaningOfName } from "@/components/sections/meaning-of-name";
import { VisitUsStrip } from "@/components/sections/visit-us-strip";

export default function Home() {
  return (
    <>
      <Hero />
      <OurStoryStrip />
      <MedanPasarHeritage />
      <SignatureItems />
      <MeaningOfName />
      <VisitUsStrip />
    </>
  );
}
