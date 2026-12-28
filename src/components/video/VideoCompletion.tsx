"use client";

import { LogoutButton } from "@/components/auth/LogoutButton";
import { brandConfig } from "@/config/brand";
import { videoConfig } from "@/config/video";
import styles from "@/app/greeting/greeting.module.css";

interface VideoCompletionProps {
  clientName: string;
  onReplay: () => void;
}

export function VideoCompletion({
  onReplay,
  clientName,
}: VideoCompletionProps) {
  const { completion } = videoConfig;

  return (
    <section
      className={styles.completion}
      aria-labelledby="completion-heading"
    >
      <div className={styles.completionContent}>
        <p className={styles.companyName}>
          {brandConfig.companyName}
        </p>

        <div className={styles.goldRule} />

        <p className={styles.eyebrow}>
          {completion.eyebrow}
        </p>

        <h1 id="completion-heading" className={styles.completionHeading}>
          {completion.heading}
        </h1>

        <p className={styles.completionMessage}>
          <span className="mb-2 block font-medium text-[#c5ad7b] [overflow-wrap:anywhere]">
            Dear {clientName},
          </span>
          {completion.message}
        </p>

        <p className={styles.signature}>
          {completion.signature}
        </p>

        <div className={styles.completionActions}>
          <button
            type="button"
            className={styles.primaryButton}
            onClick={onReplay}
          >
            <svg
              viewBox="0 0 24 24"
              width="18"
              height="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 12a9 9 0 1 1 3 6.7" />
              <path d="M3 4v8h8" />
            </svg>
            {completion.replayLabel}
          </button>

          <LogoutButton className={styles.secondaryButton}>
            {completion.exitLabel}
          </LogoutButton>
        </div>
      </div>
    </section>
  );
}


