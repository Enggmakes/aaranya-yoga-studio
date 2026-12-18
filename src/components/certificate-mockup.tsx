import { useState } from "react";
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
 * Opens the full certificate image in a clean lightbox dialog on click.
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
        aria-label="Preview Student Certificate of Completion"
      >
        <div className="relative overflow-hidden rounded-2xl border border-[#B69A58]/55 bg-[#FFFDF9] p-1.5 shadow-[0_14px_30px_-10px_rgba(24,56,32,0.22)] transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:-translate-y-1 group-hover:border-[#183820]/60 group-hover:shadow-[0_20px_38px_-10px_rgba(24,56,32,0.28)]">
          <div className="overflow-hidden rounded-xl border border-[#B69A58]/25">
            <img
              src={certificateMockup}
              alt="Sample IRA's Yoga House Certificate of Completion for participating students"
              loading="lazy"
              width={750}
              height={530}
              className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </div>
      </button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-3xl gap-0 border-0 bg-transparent p-0 shadow-none overflow-hidden [&>button]:right-3 [&>button]:top-3 [&>button]:rounded-full [&>button]:bg-[#183820]/90 [&>button]:p-1.5 [&>button]:text-[#FFF8EC] [&>button]:opacity-100 [&>button]:shadow-md [&>button]:hover:bg-[#183820]">
          <DialogHeader className="sr-only">
            <DialogTitle>Certificate of Completion</DialogTitle>
            <DialogDescription>Student Certificate of Completion image preview</DialogDescription>
          </DialogHeader>
          <img
            src={certificateMockup}
            alt="Full preview of IRA's Yoga House Certificate of Completion"
            className="w-full h-auto rounded-2xl object-contain shadow-2xl"
          />
        </DialogContent>
      </Dialog>
    </>
  );
}
