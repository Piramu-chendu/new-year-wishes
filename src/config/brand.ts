/**
 * Centralized branding, copy, and visual tokens for the portal.
 * Update values here to adjust company branding or seasonal messaging
 * without touching layout or component files.
 */
export const brandConfig = {
  companyName: "MAESTROMINDS",
  companyDisplayName: "Maestrominds",
  year: "2027",
  logo: {
    src: "/images/logo.png",
    alt: "Maestrominds logo",
    width: 200,
    height: 200,
  },
  metadata: {
    title: "New Year 2027 — Maestrominds",
    description:
      "A private New Year 2027 invitation and greeting experience crafted by Maestrominds for our valued clients.",
  },
  header: {
    editionLabel: "NEW YEAR • 2027",
  },
  invitation: {
    eyebrow: "A NEW CHAPTER",
    heading: "Happy New Year",
    year: "2027",
    supportingMessage: "New beginnings. Endless possibilities.",
    secondaryMessage: "Thank you for being part of our journey.",
  },
  login: {
    heading: "Especially for You.",
    description: "A little surprise from Maestrominds.",
    usernameLabel: "Username",
    usernamePlaceholder: "Enter your username",
    passwordLabel: "Password",
    passwordPlaceholder: "Enter your password",
    submitLabel: "Reveal Your Surprise",
    submittingLabel: "Opening Invitation...",
    devNoticeTitle: "Development Preview — Phase 2",
    devNoticeBody:
      "Client authentication is not connected yet. Sign-in verification will be enabled in Phase 4.",
  },
  footer: {
    text: "With gratitude, Maestrominds.",
  },
} as const;
