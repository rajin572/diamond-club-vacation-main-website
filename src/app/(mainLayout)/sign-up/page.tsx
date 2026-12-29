import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AccountForm } from "@/components/member/AccountForm";
import { MEMBER_AREA_LIVE } from "@/lib/member-area";

export const metadata: Metadata = { title: "Create Account", robots: { index: false, follow: false } };

export default async function SignUpPage({ searchParams }: { searchParams: Promise<{ brand?: string }> }) {
  if (!MEMBER_AREA_LIVE) notFound();
  const { brand } = await searchParams;
  return <AccountForm kind="sign-up" forceGuettaway={brand === "guettaway"} />;
}
