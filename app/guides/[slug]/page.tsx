import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MACRO_GUIDES, getGuideBySlug } from "@/lib/guidesData";
import AdSlot from "@/components/AdSlot";
import PartnerDeskCard from "@/components/PartnerDeskCard";
import JsonLd from "@/components/JsonLd";
import { getSiteUrl } from "@/lib/siteUrl";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock } from "lucide-react";

interface GuidePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return MACRO_GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: GuidePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);
  if (!guide) return { title: "Guide Not Found | MacroPulse Wire" };

  return {
    title: `${guide.title} | MacroPulse Wire`,
    description: guide.summary,
  };
}

export default async function GuideDetailPage({ params }: GuidePageProps) {
  const { slug } = await params;
  const guide = getGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const siteUrl = getSiteUrl();
  const otherGuides = MACRO_GUIDES.filter((g) => g.slug !== guide.slug);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: guide.title,
    description: guide.summary,
    datePublished: guide.publishedAt,
    author: {
      "@type": "Organization",
      name: "MacroPulse Media",
    },
    publisher: {
      "@type": "Organization",
      name: "MacroPulse Wire",
      url: siteUrl,
    },
    mainEntityOfPage: `${siteUrl}/guides/${guide.slug}`,
  };

  return (
    <article className="max-w-3xl mx-auto space-y-10">
      <JsonLd data={jsonLd} />

      <div>
        <Link
          href="/guides"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-accent transition-colors py-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
          <span>All Macro Guides</span>
        </Link>
      </div>

      <header className="space-y-4 border-b border-rule pb-6">
        <div className="flex flex-wrap items-center gap-2.5 text-xs">
          <span className="px-2.5 py-0.5 rounded bg-inset border border-rule font-medium text-ink-secondary">
            {guide.category}
          </span>
          <span className="font-mono text-ink-muted inline-flex items-center gap-1">
            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
            {guide.readTime}
          </span>
        </div>

        <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-ink tracking-tight leading-[1.15]">
          {guide.title}
        </h1>

        <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
          {guide.summary}
        </p>
      </header>

      {/* Key Takeaways Box */}
      <section className="rounded-xl border border-rule bg-surface p-6 space-y-3">
        <h2 className="text-xs font-bold text-ink">Key takeaways</h2>
        <ul className="space-y-2.5">
          {guide.keyTakeaways.map((point, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-sm text-ink-secondary leading-relaxed">
              <CheckCircle2 className="w-4 h-4 text-[#0F766E] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Body Sections */}
      <div className="space-y-8">
        {guide.sections.map((section, idx) => (
          <section key={idx} className="space-y-3">
            <h2 className="font-serif text-2xl font-semibold text-ink">
              {section.heading}
            </h2>
            {section.paragraphs.map((para, pIdx) => (
              <p key={pIdx} className="text-base text-ink-secondary leading-[1.75]">
                {para}
              </p>
            ))}
          </section>
        ))}
      </div>

      {/* Live Pair Links */}
      <section className="rounded-xl border border-rule bg-surface p-5 space-y-3">
        <h2 className="text-xs font-bold text-ink">Check live desk levels for related pairs</h2>
        <div className="flex flex-wrap gap-2">
          {guide.relatedPairs.map((pair) => (
            <Link
              key={pair}
              href={`/bias/${pair.toLowerCase()}`}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-inset border border-rule hover:border-accent text-xs font-mono font-semibold text-ink hover:text-accent transition-colors"
            >
              <span>{pair} Live Bias</span>
              <ArrowRight className="w-3 h-3" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>

      <AdSlot />

      <PartnerDeskCard />

      {/* More Guides */}
      <section className="space-y-4 pt-6 border-t border-rule">
        <h2 className="font-serif text-xl font-semibold text-ink">More Desk Guides</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {otherGuides.map((item) => (
            <Link
              key={item.slug}
              href={`/guides/${item.slug}`}
              className="rounded-xl border border-rule bg-surface p-4 space-y-2 hover:border-ink-muted transition-colors group"
            >
              <span className="text-[11px] font-mono text-ink-muted block">{item.category}</span>
              <h3 className="font-serif text-base font-semibold text-ink group-hover:text-accent transition-colors line-clamp-2 leading-snug">
                {item.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
