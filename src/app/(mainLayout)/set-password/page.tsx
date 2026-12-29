import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AccountForm } from "@/components/member/AccountForm";
import { MEMBER_AREA_LIVE } from "@/lib/member-area";

export const metadata: Metadata = { title: "New Password", robots: { index: false, follow: false } };

export default async function SetPasswordPage({ searchParams }: { searchParams: Promise<{ brand?: string }> }) {
  if (!MEMBER_AREA_LIVE) notFound();
  const { brand } = await searchParams;
  return <AccountForm kind="set-password" forceGuettaway={brand === "guettaway"} />;
}
