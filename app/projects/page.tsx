import Link from "next/link";
import Image from "next/image";
import { PROJECTS } from "@/lib/agency-data";
import ContactSection from "@/components/ContactSection";

export default function ProjectsPage() {
  return (
    <div className="w-full bg-[#0f0f0f] text-[#dbdbd7]">
      <section className="px-4 md:px-12 pt-44 pb-16 border-b border-[#2e2e2e]">
        <p className="type-eyebrow text-[#d4ff00] mb-6">ARCHIVE 2022 — 2026</p>
        <h1 className="type-section-h2 text-[#dbdbd7]">ALL PROJECTS</h1>
      </section>

      <section className="px-4 md:px-12 py-16 md:py-24 flex flex-col gap-20">
        {PROJECTS.map((project) => (
          <article
            key={project.slug}
            className="border-b border-[#2e2e2e] pb-16 flex flex-col gap-8"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end">
              <div className="md:col-span-6 flex flex-col gap-3">
                <div className="flex flex-wrap gap-3">
                  {project.tags.map((tag) => (
                    <span key={tag} className="type-eyebrow text-[#5c5c5c]">
                      {tag}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="hover:text-[#d4ff00] transition-colors w-fit"
                >
                  <h2 className="type-card-title">{project.title}</h2>
                </Link>
              </div>
              <div className="md:col-span-4">
                <p className="type-body-md text-[#dbdbd7]/85">
                  {project.description}
                </p>
              </div>
              <div className="md:col-span-2 flex md:justify-end">
                <span className="type-card-title">{project.year}</span>
              </div>
            </div>

            <Link
              href={`/projects/${project.slug}`}
              className="group block relative w-full aspect-[1440/726] bg-[#191919] overflow-hidden"
            >
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="100vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </Link>
          </article>
        ))}
      </section>

      <ContactSection />
    </div>
  );
}
