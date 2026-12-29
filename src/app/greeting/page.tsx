import type { Metadata, Viewport } from "next";
import { Suspense } from "react";
import { redirect } from "next/navigation";

import { GreetingExperience } from "@/components/video/GreetingExperience";
import { getAuthenticatedClient } from "@/lib/auth/session";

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

async function ProtectedGreeting() {
  const client = await getAuthenticatedClient();

  if (!client) {
    redirect("/login");
  }

  return <GreetingExperience clientName={client.name} videoSrc="/api/greeting/video" />;
}

export default function GreetingPage() {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-dvh items-center justify-center bg-[#171412] text-[#ece9df]">
          <p role="status" className="text-sm tracking-wider">
            Preparing your surprise...
          </p>
        </main>
      }
    >
      <ProtectedGreeting />
    </Suspense>
  );
}



