import { BLOG_POSTS } from "@/lib/agency-data";
import ContactSection from "@/components/ContactSection";

export default function BlogPage() {
  return (
    <div className="w-full bg-[#0f0f0f] text-[#dbdbd7]">
      <section className="px-4 md:px-12 pt-44 pb-16 border-b border-[#2e2e2e]">
        <p className="type-eyebrow text-[#d4ff00] mb-6">ENGINEERING NOTES</p>
        <h1 className="type-section-h2 text-[#dbdbd7]">JOURNAL</h1>
      </section>

      <section className="px-4 md:px-12 py-16 md:py-24 flex flex-col divide-y divide-[#2e2e2e] border-b border-[#2e2e2e]">
        {BLOG_POSTS.map((post) => (
          <article
            key={post.slug}
            className="py-12 grid grid-cols-1 lg:grid-cols-12 gap-6 items-baseline"
          >
            <div className="lg:col-span-3 flex flex-col gap-2">
              <span className="type-eyebrow text-[#d4ff00]">
                {post.category}
              </span>
              <span className="type-eyebrow text-[#5c5c5c]">
                {post.date} — {post.readTime}
              </span>
            </div>

            <div className="lg:col-span-9 flex flex-col gap-4">
              <h2 className="type-card-title text-[#dbdbd7]">{post.title}</h2>
              <p className="type-body-md text-[#dbdbd7]/85 max-w-3xl">
                {post.excerpt}
              </p>
            </div>
          </article>
        ))}
      </section>

      <ContactSection />
    </div>
  );
}
