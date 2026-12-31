"use client";

import { useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarDays, Home, LogOut, MessageSquareText, UserRound } from "lucide-react";
import { DASHBOARD_HREF, SESSION_SECONDS, SIGNED_IN_COOKIE, hasSignedInCookie } from "@/lib/member-area";
import { logout } from "@/service/AuthService/AuthServiceAPi";

/** The menu of the member area: a column beside the page, a small grid above it on phones. guettaways.com has no bookings. */
export function MemberNav({ guettaway }: { guettaway: boolean }) {
  const pathname = usePathname();

  // This menu is only shown with a working session. When the cookie for the header is missing, the header would say LOGIN on the other pages.
  useEffect(() => {
    if (!hasSignedInCookie()) document.cookie = `${SIGNED_IN_COOKIE}=1; path=/; max-age=${SESSION_SECONDS}; samesite=lax`;
  }, []);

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
      <form action={logout}>
        <button type="submit" className="dcv-acc-logout">
          <LogOut size={18} aria-hidden="true" />
          Log out
        </button>
      </form>
    </nav>
  );
}
