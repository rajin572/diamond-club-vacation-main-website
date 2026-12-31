import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { LoginView } from "@/components/login/LoginView";
import { getAuthToken } from "@/lib/getAuthToken";
import { DASHBOARD_HREF, MEMBER_AREA_LIVE } from "@/lib/member-area";

export const metadata: Metadata = {
  title: "Login",
  description: "Log in to Diamond Club Vacations.",
  robots: { index: false, follow: false },
};

interface LoginPageProps {
  searchParams: Promise<{ brand?: string; notice?: string }>;
}

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { brand, notice } = await searchParams;
  // Already signed in. A session that the API no longer accepts comes back here without its cookie.
  if (MEMBER_AREA_LIVE && (await getAuthToken())) redirect(DASHBOARD_HREF);
  return <LoginView forceGuettaway={brand === "guettaway"} notice={notice} />;
}
