import Image from "next/image";
import { brandConfig } from "@/config/brand";

/**
 * Editorial invitation header featuring the Maestrominds logo on the left
 * (sized generously to account for internal padding) and the New Year 2027
 * edition label on the right.
 */
export function BrandHeader() {
  return (
    <header
      className="animate-fade-in flex w-full items-center justify-between gap-4"
      style={{ animationDelay: "40ms" }}
    >
      <div className="flex shrink-0 items-center">
        {/* Preserve original 1:1 logo artwork; multiply blends its #F0E9DF paper seamlessly */}
        <Image
          src={brandConfig.logo.src}
          alt={brandConfig.logo.alt}
          width={brandConfig.logo.width}
          height={brandConfig.logo.height}
          priority
          unoptimized
          className="h-[90px] w-[90px] object-contain mix-blend-multiply sm:h-[110px] sm:w-[110px] lg:h-[128px] lg:w-[128px]"
        />
      </div>

      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="hidden h-px w-8 bg-border sm:inline-block"
        />
        <p className="text-[11px] font-semibold tracking-[0.26em] text-accent-text uppercase sm:text-xs">
          {brandConfig.header.editionLabel}
        </p>
      </div>
    </header>
  );
}
