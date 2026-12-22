import { Link } from "@tanstack/react-router";
import { ArrowUp } from "lucide-react";
import { LotusEmblem } from "./lotus-art";

export function FooterBottomBar() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="relative z-20 w-full bg-[#102A1B] text-[#FFF8EC]">
      {/* Organic Curved Wave Transition from rolling hills into the dark bottom bar */}
      <div className="absolute -top-7 left-0 right-0 h-8 w-full overflow-hidden pointer-events-none sm:-top-9 sm:h-10">
        <svg
          viewBox="0 0 1440 50"
          preserveAspectRatio="none"
          className="size-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0 32 C260 8 520 42 780 20 C1040 0 1280 34 1440 22 L1440 50 L0 50 Z"
            fill="#102A1B"
          />
        </svg>
      </div>

      {/* Content Container */}
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-6 py-6 text-xs sm:flex-row sm:gap-6 sm:px-8 sm:py-5 lg:px-12">
        {/* Left: Copyright */}
        <div className="text-center font-['Cormorant_Garamond',Georgia,serif] text-sm text-[#E2D5BE]/85 sm:text-left sm:text-base">
          &copy; 2026 IRA&apos;sYoga House. All rights reserved.
        </div>

        {/* Center: Gold Lotus Emblem with Fading Flanking Hairline Rules */}
        <div className="flex items-center gap-3">
          <span
            className="h-px w-10 sm:w-20 md:w-28 bg-gradient-to-r from-transparent via-[#C5A869]/70 to-[#C5A869]"
            aria-hidden="true"
          />
          <div className="relative flex items-center justify-center">
            <LotusEmblem
              className="size-6 sm:size-7 transition-transform duration-300 hover:scale-110"
              color="#E5C77C"
            />
          </div>
          <span
            className="h-px w-10 sm:w-20 md:w-28 bg-gradient-to-l from-transparent via-[#C5A869]/70 to-[#C5A869]"
            aria-hidden="true"
          />
        </div>

        {/* Right: Legal Links & Circular Glowing Back-To-Top Button */}
        <div className="flex items-center gap-5 sm:gap-6">
          <nav
            aria-label="Legal navigation"
            className="flex items-center gap-3 text-xs text-[#D8CAB1]/85"
          >
            <Link
              to="/privacy"
              className="transition-colors duration-200 hover:text-[#FFF8EC] hover:underline underline-offset-4"
            >
              Privacy Policy
            </Link>
            <span className="text-[#B69A58]/50" aria-hidden="true">
              |
            </span>
            <Link
              to="/terms"
              className="transition-colors duration-200 hover:text-[#FFF8EC] hover:underline underline-offset-4"
            >
              Terms
            </Link>
          </nav>

          {/* Circular Glowing Back-to-Top Button */}
          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Scroll back to top of page"
            className="group relative flex size-10 items-center justify-center rounded-full border border-[#B69A58] bg-[#142F1C] text-[#E8CCA0] shadow-[0_0_16px_rgba(182,154,88,0.45)] transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] hover:scale-110 hover:border-[#F2D794] hover:bg-[#1C3E26] hover:text-[#FFFFFF] hover:shadow-[0_0_24px_rgba(226,199,124,0.65)] active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B69A58] focus-visible:ring-offset-2 focus-visible:ring-offset-[#102A1B] cursor-pointer"
          >
            <ArrowUp className="size-4.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
