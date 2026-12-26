import type { Metadata } from "next";
import { brandConfig } from "@/config/brand";
import { LoginInvitation } from "@/components/auth/LoginInvitation";

export const metadata: Metadata = {
  title: brandConfig.metadata.title,
  description: brandConfig.metadata.description,
};

export default function LoginPage() {
  return <LoginInvitation />;
}
