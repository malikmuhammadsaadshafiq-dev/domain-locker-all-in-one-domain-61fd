import LandingNav from "@/components/landing/LandingNav";
import HeroSection from "@/components/landing/HeroSection";
import FeaturesSection from "@/components/landing/FeaturesSection";
import PricingSection from "@/components/landing/PricingSection";
import TestimonialsSection from "@/components/landing/TestimonialsSection";
import CTASection from "@/components/landing/CTASection";

export default function LandingPage() {
  return (
    <>
      <LandingNav />
      <HeroSection />
      <FeaturesSection />
      <PricingSection />
      <TestimonialsSection />
      <CTASection />
      <footer className="bg-slate-950 border-t border-slate-800 py-8 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-sm">
            &copy; 2025 Domain Locker. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy", "Terms", "Status", "Docs"].map(link => (
              <a key={link} href="#" className="text-slate-600 hover:text-slate-400 text-sm transition-colors">
                {link}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </>
  );
}
