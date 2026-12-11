import IntroSection from "@/components/IntroSection";
import ProcessSection from "@/components/ProcessSection";
import ContactSection from "@/components/ContactSection";

export default function AboutPage() {
  return (
    <div className="w-full bg-[#0f0f0f] text-[#dbdbd7]">
      <section className="px-4 md:px-12 pt-44 pb-20 border-b border-[#2e2e2e]">
        <p className="type-eyebrow text-[#d4ff00] mb-6">ABOUT THE AGENCY</p>
        <h1 className="type-section-h2 text-[#dbdbd7]">BUILT FOR SPEED</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-14 pt-10 border-t border-[#2e2e2e]">
          <div className="flex flex-col gap-2">
            <span className="type-card-title text-[#d4ff00]">99+</span>
            <span className="type-eyebrow text-[#dbdbd7]">
              AVERAGE LIGHTHOUSE PERFORMANCE
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="type-card-title text-[#dbdbd7]">40+</span>
            <span className="type-eyebrow text-[#dbdbd7]">
              PRODUCTION LAUNCHES SHIPPED
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <span className="type-card-title text-[#dbdbd7]">4 WKS</span>
            <span className="type-eyebrow text-[#dbdbd7]">
              TYPICAL MARKETING SITE SPRINT
            </span>
          </div>
        </div>
      </section>

      <IntroSection />
      <ProcessSection />
      <ContactSection />
    </div>
  );
}
