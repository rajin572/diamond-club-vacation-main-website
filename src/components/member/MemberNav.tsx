"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Home, LogOut, MessageSquareText, UserRound } from "lucide-react";
import { DASHBOARD_HREF } from "@/lib/member-area";
import { GUETTAWAY_LOGIN_HREF, LOGIN_HREF } from "@/lib/routes";

/** The menu of the member area: a column beside the page, a small grid above it on phones. guettaways.com has no bookings. */
export function MemberNav({ guettaway }: { guettaway: boolean }) {
  const pathname = usePathname();
  const links = [
    { label: "Home", href: DASHBOARD_HREF, icon: Home },
    ...(guettaway ? [] : [{ label: "My bookings", href: `${DASHBOARD_HREF}/bookings`, icon: CalendarDays }]),
    { label: "My requests", href: `${DASHBOARD_HREF}/requests`, icon: MessageSquareText },
    { label: "My details", href: `${DASHBOARD_HREF}/profile`, icon: UserRound },
  ];
  return (
    <nav className="dcv-acc-nav" aria-label="My account">
      {links.map(({ label, href, icon: Icon }) => (
        <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
          <Icon size={18} aria-hidden="true" />
          {label}
        </Link>
      ))}
      <Link href={guettaway ? GUETTAWAY_LOGIN_HREF : LOGIN_HREF} className="dcv-acc-logout">
        <LogOut size={18} aria-hidden="true" />
        Log out
      </Link>
    </nav>
  );
}
