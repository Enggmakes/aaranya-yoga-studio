import { Link } from "@tanstack/react-router";
import { ArrowRight, Mail, ShieldCheck, FileText } from "lucide-react";
import { PageHero } from "@/components/layout";
import { Button } from "@/components/ui/button";
import { studio } from "@/data/site";
import type { ReactNode } from "react";

export type LegalSectionMeta = {
  id: string;
  number: string;
  title: string;
};

type LegalPageLayoutProps = {
  eyebrow: string;
  title: string;
  intro: string;
  lastUpdated: string;
  docType: "privacy" | "terms";
  sections: LegalSectionMeta[];
  children: ReactNode;
};

/**
 * Full-size Read-mode layout for legal & sanctuary policy documents.
 * Uses a calm 68ch reading column alongside a sticky Table of Contents rail.
 */
export function LegalPageLayout({
  eyebrow,
  title,
  intro,
  lastUpdated,
  docType,
  sections,
  children,
}: LegalPageLayoutProps) {
  const isPrivacy = docType === "privacy";

  return (
    <>
      <PageHero eyebrow={eyebrow} title={title} intro={intro}>
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#142F1C]">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B69A58]/50 bg-[#FFFDF9] px-3.5 py-1.5 shadow-xs">
            {isPrivacy ? (
              <ShieldCheck className="size-3.5 text-[#285732]" aria-hidden="true" />
            ) : (
              <FileText className="size-3.5 text-[#285732]" aria-hidden="true" />
            )}
            <span>Last Updated: {lastUpdated}</span>
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#B69A58]/40 bg-[#F5EBDD]/70 px-3.5 py-1.5">
            <span>Applies to: Studio, Schools, Corporates &amp; Online Sessions</span>
          </span>
        </div>
      </PageHero>

      <section className="container-x py-12 sm:py-16 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[260px_1fr] lg:gap-14 items-start">
          {/* Sticky Document Wayfinding Rail */}
          <aside className="lg:sticky lg:top-28 space-y-6">
            <div className="rounded-3xl border border-[#B69A58]/35 bg-[#FFFDF9] p-6 shadow-xs">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#777B50]">
                On This Page
              </p>
              <nav aria-label="Document sections" className="mt-4">
                <ol className="space-y-2.5">
                  {sections.map((s) => (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        className="group flex items-baseline gap-2.5 text-xs font-medium text-[#4E5C48] transition-colors hover:text-[#142F1C]"
                      >
                        <span className="font-mono text-[10px] font-semibold text-[#B69A58] group-hover:text-[#183820] tabular-nums">
                          {s.number}
                        </span>
                        <span className="leading-snug group-hover:underline underline-offset-4">
                          {s.title}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </div>

            {/* Sibling Document Link */}
            <div className="rounded-3xl border border-[#B69A58]/30 bg-[#F5EBDD]/55 p-5">
              <p className="text-[11px] font-bold uppercase tracking-widest text-[#777B50]">
                Related Document
              </p>
              <p className="mt-1.5 font-['Cormorant_Garamond',Georgia,serif] text-xl font-bold text-[#142F1C]">
                {isPrivacy ? "Terms of Practice" : "Privacy Policy"}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#4E5C48]">
                {isPrivacy
                  ? "Read guidelines for safe mindful practice, school workshops, and studio conduct."
                  : "See how we minimize data collection and protect student & practitioner privacy."}
              </p>
              <Link
                to={isPrivacy ? "/terms" : "/privacy"}
                className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#183820] hover:underline underline-offset-4"
              >
                <span>{isPrivacy ? "Read Terms of Practice" : "Read Privacy Policy"}</span>
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
          </aside>

          {/* Calm Reading Column (65–72ch comfortable document measure) */}
          <article className="min-w-0 rounded-3xl border border-[#B69A58]/35 bg-[#FFFDF9] p-6 sm:p-10 md:p-12 shadow-xs">
            <div className="space-y-10 max-w-[70ch] text-[#2B372A] leading-relaxed text-[15px] sm:text-base">
              {children}

              {/* Footer Contact Strip Inside Document */}
              <div className="mt-12 rounded-2xl border border-[#B69A58]/35 bg-[#F5EBDD]/55 p-6 sm:p-8">
                <p className="text-[11px] font-bold uppercase tracking-widest text-[#777B50]">
                  Questions or Data Requests
                </p>
                <h2 className="mt-1.5 font-['Cormorant_Garamond',Georgia,serif] text-2xl sm:text-3xl font-bold text-[#142F1C]">
                  Reach Out to IRA&apos;s Yoga House
                </h2>
                <p className="mt-2 text-sm text-[#4E5C48] leading-relaxed">
                  For any privacy request (access, correction, or deletion of past inquiries) or
                  questions regarding workshop guidelines, write directly to our teachers.
                </p>
                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <Button
                    asChild
                    variant="pill"
                    size="lg"
                    className="bg-[#183820] text-[#FFF8EC] hover:bg-[#102A1B]"
                  >
                    <a href={`mailto:${studio.email}`}>
                      <Mail className="size-4" aria-hidden="true" />
                      <span>{studio.email}</span>
                    </a>
                  </Button>
                  <Button asChild variant="pillOutline" size="lg">
                    <Link to="/contact">
                      <span>Contact Page</span>
                      <ArrowRight className="size-4 ml-1" aria-hidden="true" />
                    </Link>
                  </Button>
                </div>
              </div>
            </div>
          </article>
        </div>
      </section>
    </>
  );
}
