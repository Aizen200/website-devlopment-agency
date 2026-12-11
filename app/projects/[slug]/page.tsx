import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { PROJECTS } from "@/lib/agency-data";
import ContactSection from "@/components/ContactSection";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="w-full bg-[#0f0f0f] text-[#dbdbd7]">
      <section className="px-4 md:px-12 pt-44 pb-12 border-b border-[#2e2e2e]">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <Link
            href="/projects"
            className="type-eyebrow text-[#5c5c5c] hover:text-[#d4ff00] transition-colors"
          >
            ← BACK TO PROJECTS
          </Link>
          <span className="type-eyebrow text-[#d4ff00]">{project.year}</span>
        </div>
        <h1 className="type-section-h2 text-[#dbdbd7]">{project.title}</h1>
        <p className="type-body-lg text-[#dbdbd7]/85 max-w-3xl mt-8">
          {project.overview}
        </p>
      </section>

      <section className="px-4 md:px-12 py-12">
        <div className="relative w-full aspect-[1440/726] bg-[#191919] overflow-hidden">
          <Image
            src={project.image}
            alt={project.title}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="px-4 md:px-12 py-16 grid grid-cols-1 md:grid-cols-12 gap-12 border-t border-[#2e2e2e]">
        <div className="md:col-span-6 flex flex-col gap-6">
          <h2 className="type-eyebrow text-[#5c5c5c]">KEY OUTCOMES</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="border border-[#2e2e2e] p-6 flex flex-col gap-2"
              >
                <span className="type-price text-[#d4ff00]">{metric.value}</span>
                <span className="type-eyebrow text-[#dbdbd7]/80">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="md:col-span-6 flex flex-col gap-6">
          <h2 className="type-eyebrow text-[#5c5c5c]">TECHNICAL STACK</h2>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center h-[31px] bg-[#dbdbd7] text-[#0f0f0f] px-4 type-eyebrow"
              >
                {tech}
              </span>
            ))}
          </div>
          <p className="type-body-md text-[#dbdbd7]/80 mt-2">
            Client: {project.client}
          </p>
        </div>
      </section>

      <ContactSection />
    </div>
  );
}
