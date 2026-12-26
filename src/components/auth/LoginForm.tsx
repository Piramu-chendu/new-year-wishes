"use client";

import { useState, type FormEvent } from "react";
import { brandConfig } from "@/config/brand";

interface FormErrors {
  username?: string;
  password?: string;
}

function EyeIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5-9.5-6.5-9.5-6.5Z" />
      <circle cx="12" cy="12" r="2.75" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3 3l18 18" />
      <path d="M10.58 10.58a2.75 2.75 0 0 0 3.84 3.84" />
      <path d="M9.88 5.65A9.4 9.4 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a17.3 17.3 0 0 1-3.16 3.94" />
      <path d="M6.61 6.61A17.2 17.2 0 0 0 2.5 12s3.5 6.5 9.5 6.5a9.4 9.4 0 0 0 4.35-1.03" />
    </svg>
  );
}

function ArrowRightIcon({ className }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function SpinnerIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="animate-spin"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeOpacity="0.28"
        strokeWidth="2"
      />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Client login card connected to the authentication API. */
export function LoginForm() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginError, setLoginError] = useState("");

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!username.trim()) {
      next.username = "Please enter your username.";
    }
    if (!password) {
      next.password = "Please enter your password.";
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validate();
    setErrors(validationErrors);
    setLoginError("");

    if (validationErrors.username || validationErrors.password) {
      const targetId = validationErrors.username ? "username" : "password";
      document.getElementById(targetId)?.focus();
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "same-origin",
        cache: "no-store",
        body: JSON.stringify({
          username: username.trim(),
          password,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setLoginError(
          result.message || "Unable to sign in. Please try again."
        );
        setPassword("");
        return;
      }

      setPassword("");
      window.location.replace("/greeting");
    } catch {
      setLoginError(
        "Unable to connect. Please try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="animate-rise-in invitation-card-shadow relative w-full max-w-[440px] border border-border bg-surface px-6 py-8 sm:px-9 sm:py-10"
      style={{ animationDelay: "220ms" }}
    >
      {/* Subtle top hairline flourish inspired by handcrafted stationery */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-accent/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-3 top-3 h-2.5 w-2.5 border-l border-t border-border"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-3 top-3 h-2.5 w-2.5 border-r border-t border-border"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 left-3 h-2.5 w-2.5 border-b border-l border-border"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-3 right-3 h-2.5 w-2.5 border-b border-r border-border"
      />

      <div className="mb-7 sm:mb-8">
        <h2 className="font-serif text-[32px] font-bold leading-[1.12] tracking-[-0.015em] text-foreground sm:text-[36px]">
          {brandConfig.login.heading}
        </h2>
        <p className="mt-2.5 text-[15px] font-medium leading-relaxed text-accent-text">
          {brandConfig.login.description}
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Username field */}
        <div>
          <label
            htmlFor="username"
            className="mb-2 block text-[12px] font-semibold tracking-[0.16em] text-primary uppercase"
          >
            {brandConfig.login.usernameLabel}
          </label>
          <input
            id="username"
            name="username"
            type="text"
            value={username}
            autoComplete="username"
            autoCapitalize="none"
            spellCheck={false}
            disabled={isSubmitting}
            placeholder={brandConfig.login.usernamePlaceholder}
            aria-invalid={Boolean(errors.username)}
            aria-describedby={errors.username ? "username-error" : undefined}
            onChange={(event) => {
              setUsername(event.target.value);
              if (errors.username) {
                setErrors((prev) => ({ ...prev, username: undefined }));
              }
              if (loginError) setLoginError("");
            }}
            className="min-h-[48px] w-full border border-border bg-background/60 px-4 py-3 text-base font-medium text-foreground placeholder:font-normal placeholder:text-accent/85 transition-colors duration-200 focus:border-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary/12 disabled:cursor-not-allowed disabled:opacity-65 sm:text-[15px]"
          />
          {errors.username && (
            <p
              id="username-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#6e352c]"
            >
              {errors.username}
            </p>
          )}
        </div>

        {/* Password field */}
        <div>
          <label
            htmlFor="password"
            className="mb-2 block text-[12px] font-semibold tracking-[0.16em] text-primary uppercase"
          >
            {brandConfig.login.passwordLabel}
          </label>
          <div className="relative">
            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              value={password}
              autoComplete="current-password"
              disabled={isSubmitting}
              placeholder={brandConfig.login.passwordPlaceholder}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? "password-error" : undefined}
              onChange={(event) => {
                setPassword(event.target.value);
                if (errors.password) {
                  setErrors((prev) => ({ ...prev, password: undefined }));
                }
                if (loginError) setLoginError("");
              }}
              className="min-h-[48px] w-full border border-border bg-background/60 py-3 pl-4 pr-12 text-base font-medium text-foreground placeholder:font-normal placeholder:text-accent/85 transition-colors duration-200 focus:border-primary focus:bg-surface focus:outline-none focus:ring-2 focus:ring-primary/12 disabled:cursor-not-allowed disabled:opacity-65 sm:text-[15px]"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              disabled={isSubmitting}
              aria-label={showPassword ? "Hide password" : "Show password"}
              aria-pressed={showPassword}
              className="absolute right-1.5 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center text-accent-text transition-colors duration-200 hover:text-foreground focus:outline-none focus-visible:ring-2 focus-visible:ring-primary/40 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {showPassword ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </div>
          {errors.password && (
            <p
              id="password-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-[#6e352c]"
            >
              {errors.password}
            </p>
          )}
        </div>

        {/* Submit button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
            className="group flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2.5 border border-primary bg-primary px-6 py-3.5 text-[13px] font-bold tracking-[0.12em] text-surface uppercase transition-all duration-300 hover:bg-[#1f1a17] focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isSubmitting ? (
              <>
                <SpinnerIcon />
                <span>{brandConfig.login.submittingLabel}</span>
              </>
            ) : (
              <>
                <span>{brandConfig.login.submitLabel}</span>
                <ArrowRightIcon className="transition-transform duration-300 group-hover:translate-x-1" />
              </>
            )}
          </button>
        </div>

        {loginError && (
          <div
            role="alert"
            aria-live="polite"
            className="animate-fade-in border border-border bg-background/80 px-4 py-3 text-left"
          >
            <p className="text-xs font-medium leading-relaxed text-[#6e352c]">
              {loginError}
            </p>
          </div>
        )}
      </form>
    </div>
  );
}

