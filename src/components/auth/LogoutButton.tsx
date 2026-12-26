"use client";

import { useState, type ReactNode } from "react";

interface LogoutButtonProps {
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
}

export function LogoutButton({
  children,
  className,
  "aria-label": ariaLabel,
}: LogoutButtonProps) {
  const [isLoggingOut, setIsLoggingOut] = useState(false);

  async function handleLogout() {
    if (isLoggingOut) return;

    setIsLoggingOut(true);

    try {
      const response = await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "same-origin",
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error("Logout failed.");
      }

      const result = await response.json();

      if (!result.success) {
        throw new Error("Logout failed.");
      }

      window.location.replace("/login");
    } catch {
      window.alert("Unable to log out. Please try again.");
      setIsLoggingOut(false);
    }
  }

  return (
    <button
      type="button"
      className={className}
      aria-label={ariaLabel}
      aria-busy={isLoggingOut}
      disabled={isLoggingOut}
      onClick={handleLogout}
      style={{
        fontFamily: "inherit",
        cursor: isLoggingOut ? "wait" : "pointer",
      }}
    >
      {isLoggingOut ? "Exiting..." : children}
    </button>
  );
}
