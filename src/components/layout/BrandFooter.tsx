import { brandConfig } from "@/config/brand";

/**
 * Minimal invitation footer.
 */
export function BrandFooter() {
  return (
    <footer
      className="animate-fade-in flex w-full items-center justify-center pt-4 lg:justify-start"
      style={{ animationDelay: "360ms" }}
    >
      <div className="flex items-center gap-3">
        <span aria-hidden="true" className="h-px w-6 bg-border" />
        <p className="font-serif text-base font-medium italic tracking-[0.01em] text-accent-text sm:text-[17px]">
          {brandConfig.footer.text}
        </p>
        <span aria-hidden="true" className="h-px w-6 bg-border lg:hidden" />
      </div>
    </footer>
  );
}
