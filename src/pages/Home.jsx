import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getHomeContent } from "../services/contentService";
import Hero from "../components/home/Hero";
import Philosophy from "../components/home/Philosophy";
import Horizons from "../components/home/Horizons";
import HowItWorks from "../components/home/HowItWorks";
import Privacy from "../components/home/Privacy";
import CTASection from "../components/home/CTASection";

export default function Home() {
  const { hash } = useLocation();
  const content = getHomeContent();

  useEffect(() => {
    if (!hash) return;
    const el = document.querySelector(hash);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [hash]);

  return (
    <>
      <Hero content={content.hero} />
      <Philosophy content={content.philosophy} />
      <Horizons content={content.horizons} />
      <HowItWorks content={content.howItWorks} />
      <Privacy content={content.privacy} />
      <CTASection content={content.cta} />
    </>
  );
}
