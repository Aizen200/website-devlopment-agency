import ContactSection from "@/components/ContactSection";

export default function ContactPage() {
  return (
    <div className="w-full bg-[#0f0f0f] text-[#dbdbd7]">
      <section className="px-4 md:px-12 pt-44 pb-12">
        <p className="type-eyebrow text-[#d4ff00] mb-4">START A PROJECT</p>
        <p className="type-body-lg text-[#dbdbd7] max-w-2xl">
          Direct access to senior web engineers and creative directors. No
          account-manager layers.
        </p>
      </section>
      <ContactSection />
    </div>
  );
}
