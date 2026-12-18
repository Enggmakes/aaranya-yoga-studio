import { useState } from "react";
import { ZoomIn } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import certificateMockup from "@/assets/certificate-mockup.jpg";

type CertificateMockupProps = {
  compact?: boolean;
};

/**
 * Compact clickable mockup card of the student Certificate of Completion.
 * Opens an enlarged lightbox dialog for principals and coordinators to inspect.
 */
export function CertificateMockup({ compact = false }: CertificateMockupProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`group relative block cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#183820] rounded-2xl ${
          compact ? "w-52 sm:w-60" : "w-64 sm:w-72"
        }`}
        aria-label="Preview sample Student Certificate of Completion"
      >
        <div className="relative overflow-hidden rounded-2xl border border-[#B69A58]/55 bg-[#FFFDF9] p-1.5 shadow-[0_14px_30px_-10px_rgba(24,56,32,0.22)] transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-1 group-hover:border-[#183820]/60 group-hover:shadow-[0_20px_38px_-10px_rgba(24,56,32,0.28)]">
          <div className="relative overflow-hidden rounded-xl border border-[#B69A58]/25">
            <img
              src={certificateMockup}
              alt="Sample IRA's Yoga House Certificate of Completion for participating students"
              loading="lazy"
              width={750}
              height={530}
              className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
            <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-[#183820]/90 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#FFF8EC] shadow-xs backdrop-blur-xs transition-transform duration-200 group-hover:scale-105">
              <ZoomIn className="size-3 text-[#B69A58]" aria-hidden="true" />
              <span>Sample Mockup</span>
            </span>
          </div>
        </div>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl border-[#B69A58]/40 bg-[#FAF8F5] p-4 sm:p-6">
          <DialogHeader>
            <DialogTitle className="font-['Cormorant_Garamond',Georgia,serif] text-2xl sm:text-3xl font-bold text-[#142F1C]">
              Certificate of Completion — Student Sample
            </DialogTitle>
            <DialogDescription className="text-xs sm:text-sm text-[#4E5C48]">
              Provided as high-resolution printable PDF/PNG for participating students with student
              name, workshop title, date, duration, and verified Certificate ID.
            </DialogDescription>
          </DialogHeader>
          <div className="overflow-hidden rounded-2xl border border-[#B69A58]/40 bg-[#FFFDF9] p-2 shadow-soft">
            <img
              src={certificateMockup}
              alt="Full preview of IRA's Yoga House Certificate of Completion"
              className="w-full h-auto rounded-xl object-contain"
            />
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
