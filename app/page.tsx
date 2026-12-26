import AppMarquee from "@/components/home/AppMarquee";
import CtaBand from "@/components/home/CtaBand";
import Faq from "@/components/home/Faq";
import FeatureCards from "@/components/home/FeatureCards";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import PricingTeaser from "@/components/home/PricingTeaser";
import TonesTry from "@/components/home/TonesTry";
import { ROUTES } from "@/lib/config";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata(
  ROUTES.home,
  "Rewrite: write it rough, send it right",
  "Select any text, press one shortcut, and pick from three better versions in the tone you need. Works in every app on Mac and Windows.",
);

export default function Home() {
  return (
    <>
      <Hero />
      <AppMarquee />
      <HowItWorks />
      <FeatureCards />
      <TonesTry />
      <PricingTeaser />
      <Faq />
      <CtaBand />
    </>
  );
}
