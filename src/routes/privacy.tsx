import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2, Lock, EyeOff, ShieldCheck } from "lucide-react";
import { LegalPageLayout, type LegalSectionMeta } from "@/components/legal-page-layout";
import { siteUrl, studio } from "@/data/site";

const sections: LegalSectionMeta[] = [
  { id: "overview", number: "01", title: "Privacy by Design Commitment" },
  { id: "data-collected", number: "02", title: "Data We Collect & Purpose" },
  { id: "how-sent", number: "03", title: "How Inquiries Are Transmitted" },
  { id: "no-tracking", number: "04", title: "Cookies, Storage & Analytics" },
  { id: "students", number: "05", title: "School Workshops & Student Privacy" },
  { id: "third-parties", number: "06", title: "Third-Party Services Used" },
  { id: "security", number: "07", title: "Security & Confidentiality Safeguards" },
  { id: "rights", number: "08", title: "Your Rights & Deletion Requests" },
];

const dataInventory = [
  {
    source: "Class / Workshop Enquiry Form",
    fields: "Name, Email Address, Selected Program (Phone & Message are optional)",
    purpose: "Responding to booking requests, sharing school/corporate proposals, and scheduling batches.",
    storage: "Forwarded directly to our studio inbox and optional WhatsApp chat; no website database.",
  },
  {
    source: "Newsletter Circle Signup",
    fields: "Email Address only",
    purpose: "Sending occasional yoga tips, workshop updates, and wellness letters (strictly opt-in).",
    storage: "Delivered to our studio email list; remove anytime via reply or email request.",
  },
  {
    source: "Direct WhatsApp / Phone / Email",
    fields: "Contact details & message you choose to share",
    purpose: "One-to-one consultation, batch coordination, and institutional scheduling.",
    storage: "Retained only within direct teacher communication threads while coordinating.",
  },
];

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Privacy Policy — IRA's yoga house" },
      {
        name: "description",
        content:
          "How IRA's yoga house practices Privacy by Design: strict data minimization, zero behavioral tracking cookies, student privacy protection, and transparent contact handling.",
      },
      { property: "og:title", content: "Privacy Policy — IRA's yoga house" },
      {
        property: "og:description",
        content:
          "Transparent, Privacy-by-Design commitment from IRA's yoga house — minimal data, zero ad tracking, and direct practitioner control.",
      },
      { property: "og:url", content: `${siteUrl}/privacy` },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/privacy` }],
  }),
  component: PrivacyPage,
});

function PrivacyPage() {
  return (
    <LegalPageLayout
      eyebrow="Legal & Privacy Architecture"
      title="Privacy Policy"
      intro="Built on Privacy by Design principles: we collect only what is necessary to answer your inquiry, never run ad trackers or behavioral cookies, and never sell or share practitioner details."
      lastUpdated="December 2026"
      docType="privacy"
      sections={sections}
    >
      {/* Quick Privacy Highlights Strip */}
      <div className="grid gap-3 sm:grid-cols-3 rounded-2xl border border-[#B69A58]/30 bg-[#F5EBDD]/45 p-5">
        <div className="flex items-start gap-2.5">
          <EyeOff className="size-4 text-[#183820] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-xs font-bold text-[#142F1C]">Zero Ad Tracking</p>
            <p className="text-xs text-[#4E5C48] mt-0.5">
              No analytics pixels or third-party ad cookies.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <ShieldCheck className="size-4 text-[#183820] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-xs font-bold text-[#142F1C]">Data Minimization</p>
            <p className="text-xs text-[#4E5C48] mt-0.5">
              Only essential contact fields, clearly explained.
            </p>
          </div>
        </div>
        <div className="flex items-start gap-2.5">
          <Lock className="size-4 text-[#183820] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="text-xs font-bold text-[#142F1C]">Full User Control</p>
            <p className="text-xs text-[#4E5C48] mt-0.5">
              Request access, edits, or deletion anytime.
            </p>
          </div>
        </div>
      </div>

      <section id="overview" className="scroll-mt-28 space-y-3">
        <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl sm:text-3xl font-bold text-[#142F1C]">
          01. Privacy by Design Commitment
        </h2>
        <p>
          At <strong className="font-semibold text-[#142F1C]">{studio.name}</strong> (accessible at{" "}
          <span className="font-medium text-[#183820]">{siteUrl}</span>), your trust matters just as
          much off the mat as it does inside our sessions. Rather than treating privacy as an
          afterthought, our website is structured around{" "}
          <strong className="font-semibold text-[#142F1C]">Privacy by Design</strong>:
        </p>
        <ul className="space-y-2 text-sm text-[#4E5C48] pl-1">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="size-4 text-[#285732] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong className="text-[#142F1C]">Data Minimization:</strong> We request only the
              minimum fields needed to respond to your booking or newsletter request.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="size-4 text-[#285732] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong className="text-[#142F1C]">Purpose Limitation:</strong> Information shared for
              a class or workshop proposal is used strictly for that communication.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="size-4 text-[#285732] shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong className="text-[#142F1C]">Privacy as Default:</strong> No user accounts, no
              pre-checked consent boxes, and no background profiling scripts.
            </span>
          </li>
        </ul>
      </section>

      <section id="data-collected" className="scroll-mt-28 space-y-4">
        <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl sm:text-3xl font-bold text-[#142F1C]">
          02. Data We Collect &amp; Purpose
        </h2>
        <p>
          We do not collect sensitive financial details, payment card data, Aadhaar/ID numbers, or
          medical charts through this website. The table below lists every piece of personal
          information you may voluntarily submit:
        </p>

        <div className="overflow-x-auto rounded-2xl border border-[#B69A58]/35">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#B69A58]/30 bg-[#F5EBDD]/65 text-[#142F1C]">
                <th className="px-4 py-3 font-bold">Touchpoint</th>
                <th className="px-4 py-3 font-bold">Fields Collected</th>
                <th className="px-4 py-3 font-bold">Stated Purpose &amp; Handling</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#B69A58]/20 bg-[#FFFDF9]">
              {dataInventory.map((row) => (
                <tr key={row.source} className="align-top">
                  <td className="px-4 py-3.5 font-semibold text-[#142F1C] whitespace-nowrap">
                    {row.source}
                  </td>
                  <td className="px-4 py-3.5 text-[#384635]">{row.fields}</td>
                  <td className="px-4 py-3.5 text-[#4E5C48]">
                    <p>{row.purpose}</p>
                    <p className="mt-1 text-xs text-[#6B7552]">{row.storage}</p>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section id="how-sent" className="scroll-mt-28 space-y-3">
        <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl sm:text-3xl font-bold text-[#142F1C]">
          03. How Inquiries Are Transmitted
        </h2>
        <p>
          This website does not operate an external user-profile database or sell lead lists. When
          you submit the booking or contact enquiry form:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[#4E5C48]">
          <li>
            Your browser prepares an inquiry notification delivered via an encrypted form-forwarding
            gateway (Web3Forms or FormSubmit) directly to our studio inbox ({studio.email}).
          </li>
          <li>
            If you choose to continue via WhatsApp, a pre-filled draft opens directly in WhatsApp
            addressed to {studio.phone}; you review and press send yourself.
          </li>
          <li>
            We retain inquiry emails and WhatsApp correspondence only as long as required to schedule
            your session, maintain institutional workshop records, or fulfill legal/tax requirements.
          </li>
        </ul>
      </section>

      <section id="no-tracking" className="scroll-mt-28 space-y-3">
        <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl sm:text-3xl font-bold text-[#142F1C]">
          04. Cookies, Browser Storage &amp; Analytics
        </h2>
        <p>
          By design, our public website runs without advertising trackers, cross-site profiling,
          retargeting pixels, or behavioral telemetry cookies:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[#4E5C48]">
          <li>
            We do not store your name, email, or browsing activity in{" "}
            <code className="rounded bg-[#F5EBDD] px-1.5 py-0.5 text-xs text-[#142F1C]">
              localStorage
            </code>{" "}
            or{" "}
            <code className="rounded bg-[#F5EBDD] px-1.5 py-0.5 text-xs text-[#142F1C]">
              sessionStorage
            </code>
            .
          </li>
          <li>
            Practice walkthrough videos on the Services section use YouTube&apos;s privacy-enhanced{" "}
            <code className="rounded bg-[#F5EBDD] px-1.5 py-0.5 text-xs text-[#142F1C]">
              youtube-nocookie.com
            </code>{" "}
            domain and load only after you explicitly click Play.
          </li>
          <li>
            The Pune location map on the Contact page loads lazily with{" "}
            <code className="rounded bg-[#F5EBDD] px-1.5 py-0.5 text-xs text-[#142F1C]">
              no-referrer-when-downgrade
            </code>{" "}
            policy.
          </li>
        </ul>
      </section>

      <section id="students" className="scroll-mt-28 space-y-3">
        <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl sm:text-3xl font-bold text-[#142F1C]">
          05. School Workshops &amp; Student Privacy (Std 2nd–12th)
        </h2>
        <p>
          Because our school programs serve minors and students from Std 2nd to 12th, we maintain
          strict boundaries around institutional data:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[#4E5C48]">
          <li>
            All school sessions are arranged through authorized school principals, teachers, or
            coordinators—never by soliciting personal contact details directly from minor students on
            this site.
          </li>
          <li>
            Student names used for official attendance sheets or{" "}
            <strong className="text-[#142F1C]">Certificates of Completion</strong> are handled
            solely for educational recognition in coordination with the school and are never shared
            with advertisers or unrelated third parties.
          </li>
          <li>
            Workshop photography or media kits for annual school reports are captured strictly with
            prior consent from school authorities.
          </li>
        </ul>
      </section>

      <section id="third-parties" className="scroll-mt-28 space-y-3">
        <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl sm:text-3xl font-bold text-[#142F1C]">
          06. Third-Party Services Used
        </h2>
        <p>
          When you interact with specific optional features, only the data required for that action
          passes to the relevant infrastructure provider:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[#4E5C48]">
          <li>
            <strong className="text-[#142F1C]">Form Forwarding (Web3Forms / FormSubmit):</strong>{" "}
            Delivers your contact form or newsletter email over HTTPS to {studio.email}.
          </li>
          <li>
            <strong className="text-[#142F1C]">WhatsApp (Meta):</strong> Activated only when you tap
            a WhatsApp button or submit a booking inquiry; subject to WhatsApp&apos;s end-to-end
            messaging policy.
          </li>
          <li>
            <strong className="text-[#142F1C]">Google Fonts:</strong> Serves stylesheet and font
            files for site typography.
          </li>
          <li>
            <strong className="text-[#142F1C]">YouTube No-Cookie &amp; Google Maps:</strong> Loaded
            strictly inside interactive video modals or the Contact page map frame.
          </li>
        </ul>
      </section>

      <section id="security" className="scroll-mt-28 space-y-3">
        <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl sm:text-3xl font-bold text-[#142F1C]">
          07. Security &amp; Confidentiality Safeguards
        </h2>
        <p>
          We apply defense-in-depth technical safeguards to keep every visitor interaction safe:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[#4E5C48]">
          <li>All site traffic and form submissions are encrypted in transit over HTTPS/TLS.</li>
          <li>
            Server responses enforce strict security headers (
            <code className="rounded bg-[#F5EBDD] px-1.5 py-0.5 text-xs text-[#142F1C]">
              X-Content-Type-Options
            </code>
            ,{" "}
            <code className="rounded bg-[#F5EBDD] px-1.5 py-0.5 text-xs text-[#142F1C]">
              X-Frame-Options
            </code>
            ,{" "}
            <code className="rounded bg-[#F5EBDD] px-1.5 py-0.5 text-xs text-[#142F1C]">
              Referrer-Policy
            </code>
            , and{" "}
            <code className="rounded bg-[#F5EBDD] px-1.5 py-0.5 text-xs text-[#142F1C]">
              Permissions-Policy
            </code>
            ) alongside CSRF middleware protection.
          </li>
          <li>
            Client inputs are validated and length-bounded strictly (for example via Zod schemas)
            before submission, and runtime error logs avoid recording form payloads or PII.
          </li>
        </ul>
      </section>

      <section id="rights" className="scroll-mt-28 space-y-3">
        <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl sm:text-3xl font-bold text-[#142F1C]">
          08. Your Rights &amp; Deletion Requests
        </h2>
        <p>
          Consistent with global Privacy by Design standards (including India&apos;s Digital Personal
          Data Protection Act principles and GDPR-aligned rights), you always retain full control
          over your contact details:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[#4E5C48]">
          <li>
            <strong className="text-[#142F1C]">Access &amp; Export:</strong> Ask what correspondence
            or inquiry details we hold for your email address.
          </li>
          <li>
            <strong className="text-[#142F1C]">Correction:</strong> Request updates to your name,
            school/company details, or preferred contact email.
          </li>
          <li>
            <strong className="text-[#142F1C]">Erasure / Unsubscribe:</strong> Request permanent
            deletion of any past inquiry email or removal from our wellness newsletter at any time by
            writing to <strong className="text-[#142F1C]">{studio.email}</strong> or messaging{" "}
            <strong className="text-[#142F1C]">{studio.phone}</strong>.
          </li>
        </ul>
      </section>
    </LegalPageLayout>
  );
}
