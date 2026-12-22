import { createFileRoute } from "@tanstack/react-router";
import { CheckCircle2 } from "lucide-react";
import { LegalPageLayout, type LegalSectionMeta } from "@/components/legal-page-layout";
import { siteUrl, studio } from "@/data/site";

const sections: LegalSectionMeta[] = [
  { id: "welcome", number: "01", title: "Sanctuary Scope & Acceptance" },
  { id: "wellness-notice", number: "02", title: "Educational Wellness Scope (Non-Medical)" },
  { id: "health-safety", number: "03", title: "Physical Readiness & Personal Responsibility" },
  { id: "schools-terms", number: "04", title: "School & Educational Workshops (Std 2nd–12th)" },
  { id: "corporate-terms", number: "05", title: "Corporate & Workplace Sessions" },
  { id: "attendance", number: "06", title: "Booking, Etiquette & Scheduling" },
  { id: "media-ip", number: "07", title: "Materials, Certificates & Media Consent" },
  { id: "liability", number: "08", title: "Limitation of Responsibility" },
];

export const Route = createFileRoute("/terms")({
  head: () => ({
    meta: [
      { title: "Terms of Practice — IRA's yoga house" },
      {
        name: "description",
        content:
          "Terms of Practice and sanctuary guidelines for individual batches, school workshops (Std 2nd to 12th), and corporate wellness programs at IRA's yoga house.",
      },
      { property: "og:title", content: "Terms of Practice — IRA's yoga house" },
      {
        property: "og:description",
        content:
          "Guidelines for safe somatic practice, school workshops, corporate desk sessions, and shared sanctuary etiquette at IRA's yoga house.",
      },
      { property: "og:url", content: `${siteUrl}/terms` },
      { property: "og:type", content: "website" },
    ],
    links: [{ rel: "canonical", href: `${siteUrl}/terms` }],
  }),
  component: TermsPage,
});

function TermsPage() {
  return (
    <LegalPageLayout
      eyebrow="Sanctuary Agreement & Guidelines"
      title="Terms of Practice"
      intro="Clear, respectful guidance for all studio sessions, online classes, school workshops, and workplace wellness programs at IRA's yoga house."
      lastUpdated="December 2026"
      docType="terms"
      sections={sections}
    >
      <section id="welcome" className="scroll-mt-28 space-y-3">
        <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl sm:text-3xl font-bold text-[#142F1C]">
          01. Sanctuary Scope &amp; Acceptance
        </h2>
        <p>
          Welcome to <strong className="font-semibold text-[#142F1C]">{studio.name}</strong>. By
          browsing our website, submitting a session inquiry, or attending any on-site studio class,
          live online batch, school workshop, or corporate wellness program, you agree to observe
          these Terms of Practice along with our{" "}
          <strong className="font-semibold text-[#142F1C]">Privacy Policy</strong>.
        </p>
        <p>
          Our shared aim is to preserve a calm, respectful, and pressure-free learning atmosphere
          for every individual, student, educator, and workplace team.
        </p>
      </section>

      <section id="wellness-notice" className="scroll-mt-28 space-y-3">
        <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl sm:text-3xl font-bold text-[#142F1C]">
          02. Educational Wellness Scope (Non-Medical Disclaimer)
        </h2>
        <p>
          All sessions taught by {studio.name} — including Hatha Yoga, Ashtanga Yoga, Cyclic
          Meditation (CM), Yoga Nidra, Tratak gazing meditation, Chair Yoga, Surya Namaskar, and
          Pranayama breathwork — are holistic educational practices intended for stress regulation,
          postural awareness, mindfulness, and everyday physical ease.
        </p>
        <div className="rounded-2xl border border-[#B69A58]/40 bg-[#F5EBDD]/55 p-5 text-sm text-[#142F1C]">
          <p className="font-semibold">
            Yoga and breathwork sessions do not constitute medical advice, clinical diagnosis,
            psychiatric therapy, or physiotherapy treatment.
          </p>
          <p className="mt-1.5 text-[#4E5C48] leading-relaxed">
            Always consult a qualified physician or healthcare specialist before starting any new
            physical or breathwork discipline if you are managing acute injuries, recent surgeries,
            chronic pain, cardiovascular concerns, glaucoma, epilepsy, or pregnancy.
          </p>
        </div>
      </section>

      <section id="health-safety" className="scroll-mt-28 space-y-3">
        <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl sm:text-3xl font-bold text-[#142F1C]">
          03. Physical Readiness &amp; Personal Responsibility
        </h2>
        <ul className="space-y-2.5 text-sm sm:text-base text-[#4E5C48]">
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="size-4 text-[#285732] shrink-0 mt-1" aria-hidden="true" />
            <span>
              <strong className="text-[#142F1C]">Move at Your Natural Pace:</strong> Yoga at our
              sanctuary is never competitive. Stop or rest in a comfortable seated posture whenever
              breath becomes strained, dizzy, or uncomfortable.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="size-4 text-[#285732] shrink-0 mt-1" aria-hidden="true" />
            <span>
              <strong className="text-[#142F1C]">Disclose Physical Needs Early:</strong> Please
              inform your instructor prior to class regarding knee/back injuries, eye sensitivity
              (for Tratak), high blood pressure, or recent recovery so safe prop modifications can
              be provided.
            </span>
          </li>
          <li className="flex items-start gap-2.5">
            <CheckCircle2 className="size-4 text-[#285732] shrink-0 mt-1" aria-hidden="true" />
            <span>
              <strong className="text-[#142F1C]">Voluntary Adjustments:</strong> Any verbal cue or
              optional posture support offered by an instructor may always be declined at your
              discretion.
            </span>
          </li>
        </ul>
      </section>

      <section id="schools-terms" className="scroll-mt-28 space-y-3">
        <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl sm:text-3xl font-bold text-[#142F1C]">
          04. School &amp; Educational Workshops (Std 2nd–12th)
        </h2>
        <p>
          For campus programs including <strong className="text-[#142F1C]">Exam Calm</strong>,{" "}
          <strong className="text-[#142F1C]">Daily Focus Batches</strong>, and{" "}
          <strong className="text-[#142F1C]">Teacher Recharge</strong>:
        </p>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[#4E5C48]">
          <li>
            Sessions are scheduled and conducted directly with school management, principals, or
            faculty coordinators for students in Std 2nd to 12th and teaching staff.
          </li>
          <li>
            The hosting institution ensures a safe, ventilated classroom, hall, or auditorium with
            faculty supervision present during all student batches.
          </li>
          <li>
            Chair Yoga, Exam Calm, and seated Pranayama require no mats or uniform changes; floor-mat
            sessions such as Surya Namaskar or Cyclic Meditation require cleared floor space and
            appropriate yoga mats.
          </li>
          <li>
            Where agreed in the workshop proposal, {studio.name} provides attendance rosters, pre/post
            wellness feedback summaries, and official Certificates of Completion for participating
            students.
          </li>
        </ul>
      </section>

      <section id="corporate-terms" className="scroll-mt-28 space-y-3">
        <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl sm:text-3xl font-bold text-[#142F1C]">
          05. Corporate &amp; Workplace Sessions
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[#4E5C48]">
          <li>
            Workplace workshops (De-Stress at Desk, Productivity &amp; Better Sleep, Leadership Focus)
            may be delivered on-site at company premises in Pune or via live interactive online
            conference batches.
          </li>
          <li>
            Participating employees should ensure their office chair or workstation area is stable
            (lockable wheels or firm floor footing) during seated movement sequences.
          </li>
          <li>
            Sessions can be conducted in English, Hindi, or Marathi as agreed during corporate
            proposal onboarding.
          </li>
        </ul>
      </section>

      <section id="attendance" className="scroll-mt-28 space-y-3">
        <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl sm:text-3xl font-bold text-[#142F1C]">
          06. Booking, Etiquette &amp; Scheduling
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-sm sm:text-base text-[#4E5C48]">
          <li>
            Class inquiries submitted online are confirmed only after mutual coordination of batch
            availability, modality (on-site or online), and timings with our instructors.
          </li>
          <li>
            For 1-on-1 private sessions or institutional demos, kindly provide advance notice before
            rescheduling so batch slots can be adjusted smoothly.
          </li>
          <li>
            Please arrive 5–10 minutes settled before studio practices, keep mobile devices on
            silent, and uphold a calm, phone-free, non-judgmental space for fellow practitioners.
          </li>
        </ul>
      </section>

      <section id="media-ip" className="scroll-mt-28 space-y-3">
        <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl sm:text-3xl font-bold text-[#142F1C]">
          07. Materials, Certificates &amp; Media Consent
        </h2>
        <p>
          All curriculum outlines, written practice guides, brand visuals, and studio documentation on
          this site remain the intellectual property of {studio.name} and may not be republished
          commercially without written permission.
        </p>
        <p className="text-sm sm:text-base text-[#4E5C48]">
          For schools and corporate events where annual-report photos or highlight clips are requested
          as part of the deliverable kit, photography is taken only with explicit organizer approval
          and respectful participant consent.
        </p>
      </section>

      <section id="liability" className="scroll-mt-28 space-y-3">
        <h2 className="font-['Cormorant_Garamond',Georgia,serif] text-2xl sm:text-3xl font-bold text-[#142F1C]">
          08. Limitation of Responsibility
        </h2>
        <p className="text-sm sm:text-base text-[#4E5C48]">
          To the maximum extent permitted under applicable law in Maharashtra, India, {studio.name}{" "}
          and its teachers provide all instruction in good faith for general wellness and education
          and are not liable for injuries resulting from practicing beyond disclosed medical
          advisories, ignoring safety cues, or unapproved self-practice outside supervised sessions.
        </p>
      </section>
    </LegalPageLayout>
  );
}
