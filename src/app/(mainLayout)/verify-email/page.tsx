import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AccountForm } from "@/components/member/AccountForm";
import { MEMBER_AREA_LIVE } from "@/lib/member-area";

export const metadata: Metadata = { title: "Confirm Your Email", robots: { index: false, follow: false } };

/** Opened by the link in the emails after a sign-up and after a new email: /verify-email#token=... */
export default async function VerifyEmailPage({ searchParams }: { searchParams: Promise<{ brand?: string }> }) {
  if (!MEMBER_AREA_LIVE) notFound();
  const { brand } = await searchParams;
  return <AccountForm kind="verify-email" forceGuettaway={brand === "guettaway"} />;
}
