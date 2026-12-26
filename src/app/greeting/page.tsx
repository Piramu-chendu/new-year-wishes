import type { Metadata, Viewport } from "next";
import { GreetingExperience } from "@/components/video/GreetingExperience";

export const metadata: Metadata = {
  title: "Your New Year Surprise | Maestrominds",
  description: "A special New Year greeting from Maestrominds.",
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  themeColor: "#171412",
};

export default function GreetingPage() {
  return <GreetingExperience />;
}
