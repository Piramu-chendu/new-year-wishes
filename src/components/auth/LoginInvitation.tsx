import { brandConfig } from "@/config/brand";
import { NewYearBackdrop } from "@/components/decorative/NewYearBackdrop";
import { BrandHeader } from "@/components/layout/BrandHeader";
import { BrandFooter } from "@/components/layout/BrandFooter";
import { LoginForm } from "@/components/auth/LoginForm";

/**
 * Minimal monoline divider inspired by the sharp geometric facets
 * of the Maestrominds ink monogram.
 */
function EditorialRule() {
  return (
    <div
      aria-hidden="true"
      className="animate-rule-expand my-5 flex items-center justify-center gap-3 sm:my-6 lg:justify-start"
      style={{ animationDelay: "260ms" }}
    >
      <span className="h-px w-12 bg-accent/65 sm:w-16" />
      <span className="h-1.5 w-1.5 rotate-45 border border-primary/70" />
      <span className="h-px w-12 bg-accent/65 sm:w-16 lg:w-20" />
    </div>
  );
}

/**
 * Full-viewport luxury editorial New Year 2027 invitation & login view.
 * Shared by `/` and `/login`.
 */
export function LoginInvitation() {
  return (
    <div className="relative flex min-h-dvh w-full flex-col overflow-x-clip bg-background text-foreground">
      <NewYearBackdrop />

      {/* Inner safe area sitting cleanly inside the outer stationery frame */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1280px] flex-1 flex-col justify-between px-7 py-5 sm:px-12 sm:py-8 md:px-14 md:py-9 lg:px-20 lg:py-9">
        <BrandHeader />

        <main className="my-auto flex w-full flex-1 flex-col items-center justify-center gap-7 py-5 sm:gap-8 sm:py-6 lg:flex-row lg:items-center lg:justify-between lg:gap-14 lg:py-4">
          {/* Left editorial greeting column */}
          <section
            aria-labelledby="invitation-heading"
            className="flex w-full max-w-[580px] flex-col items-center text-center lg:items-start lg:text-left"
          >
            {/* Eyebrow */}
            <div
              className="animate-rise-in flex items-center gap-3"
              style={{ animationDelay: "100ms" }}
            >
              <span
                aria-hidden="true"
                className="h-px w-5 bg-accent/70 lg:hidden"
              />
              <p className="text-[12px] font-semibold tracking-[0.28em] text-accent-text uppercase sm:text-[13px]">
                {brandConfig.invitation.eyebrow}
              </p>
              <span
                aria-hidden="true"
                className="h-px w-5 bg-accent/70 lg:w-8"
              />
            </div>

            {/* Bold non-italic Playfair Display heading */}
            <h1
              id="invitation-heading"
              className="animate-rise-in mt-3 font-serif font-bold not-italic leading-[1.06] tracking-[-0.015em] text-foreground sm:mt-4"
              style={{
                animationDelay: "160ms",
                fontSize: "clamp(2.35rem, 4.6vw, 4.25rem)",
              }}
            >
              {brandConfig.invitation.heading}
              <span className="sr-only"> {brandConfig.invitation.year}</span>
            </h1>

            {/* Large bold solid 2027 typography (no shimmer/gradient) */}
            <div
              className="animate-rise-in relative mt-1 flex items-center justify-center lg:justify-start"
              style={{ animationDelay: "220ms" }}
            >
              <span
                aria-hidden="true"
                className="ny-year-shimmer lining-nums select-none font-serif font-extrabold not-italic leading-[0.9] tracking-[0.01em] text-primary"
                style={{ fontSize: "clamp(5.25rem, 11.2vw, 9.75rem)" }}
              >
                {brandConfig.invitation.year}
              </span>
              <span
                aria-hidden="true"
                className="ml-5 hidden h-20 w-px bg-gradient-to-b from-transparent via-accent/45 to-transparent xl:block"
              />
              <span
                aria-hidden="true"
                className="ml-3 hidden rotate-90 text-[10px] font-semibold tracking-[0.28em] text-accent-text/85 uppercase xl:block"
              >
                EDITION
              </span>
            </div>

            <EditorialRule />

            {/* Supporting messages */}
            <p
              className="animate-rise-in font-serif text-[21px] font-semibold leading-snug tracking-[0.005em] text-foreground sm:text-[24px] lg:text-[26px]"
              style={{ animationDelay: "300ms" }}
            >
              {brandConfig.invitation.supportingMessage}
            </p>
            <p
              className="animate-rise-in mt-2.5 max-w-[38ch] text-[15px] font-medium leading-relaxed text-accent-text sm:text-base"
              style={{ animationDelay: "350ms" }}
            >
              {brandConfig.invitation.secondaryMessage}
            </p>

            {/* Delicate bottom geometric sparkle motif on desktop */}
            <div
              aria-hidden="true"
              className="animate-fade-in mt-6 hidden items-center gap-2.5 text-accent/70 lg:flex"
              style={{ animationDelay: "420ms" }}
            >
              <svg
                width="14"
                height="14"
                viewBox="0 0 16 16"
                fill="none"
                className="shrink-0"
              >
                <path
                  d="M8 1L9.4 6.6L15 8L9.4 9.4L8 15L6.6 9.4L1 8L6.6 6.6L8 1Z"
                  stroke="currentColor"
                  strokeWidth="1"
                />
              </svg>
              <span className="h-px w-10 bg-border" />
              <span className="text-[11px] font-semibold tracking-[0.24em] text-accent-text uppercase">
                PRIVATE CLIENT INVITATION
              </span>
            </div>
          </section>

          {/* Right login card column */}
          <section
            aria-label="Client sign in"
            className="flex w-full justify-center lg:w-auto lg:min-w-[400px] lg:justify-end xl:min-w-[430px]"
          >
            <LoginForm />
          </section>
        </main>

        <BrandFooter />
      </div>
    </div>
  );
}
