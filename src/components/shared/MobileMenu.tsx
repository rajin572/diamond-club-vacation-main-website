"use client";

import { useEffect, useState } from "react";
import { NavLinkItem } from "./NavLinkItem";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import type { DesignLink } from "./design/types";

interface MobileMenuProps {
  links: DesignLink[];
  /** `external`: the button opens another site (Marriott) in a new tab. */
  inquire: DesignLink & { external?: boolean };
  isPassoverPage?: boolean;
  /** No Inquire / Contact button (the Inquire page itself). */
  hideAction?: boolean;
  /** Login link after the action button (design only); omitted on the login page. */
  login?: DesignLink;
}

/** Hamburger + dropdown shown below 900px, where the client's design hides the link row. */
export function MobileMenu({ links, inquire, isPassoverPage, hideAction, login }: MobileMenuProps) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    // Collapse the menu after any navigation.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOpen(false);
  }, [pathname]);

  const buttonLabel = inquire?.label ?? (isPassoverPage ? "Inquire" : "Contact");
  const buttonHref = inquire?.href ?? (isPassoverPage ? "/inquire?holiday=passover-2027" : "/contact");

  return (
    <>
      <button
        type="button"
        className="dcv-menu-toggle"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="dcv-mobile-menu"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? <X size={22} /> : <Menu size={22} />}
      </button>
      {open && (
        <nav id="dcv-mobile-menu" className="dcv-mobile-menu" aria-label="Mobile">
          {links.map((link) => (
            <NavLinkItem key={`${link.label}-${link.href}`} link={link} />
          ))}
          {!hideAction &&
            (inquire?.external ? (
              <a className="dcv-btn" href={buttonHref} target="_blank" rel="noopener noreferrer" aria-label={`${buttonLabel} on Marriott (opens in a new tab)`}>
                {buttonLabel}
              </a>
            ) : (
              <Link className="dcv-btn" href={buttonHref}>
                {buttonLabel}
              </Link>
            ))}
          {login && (
            <Link className="dcv-btn dcv-btn--ghost" href={login.href}>
              {login.label}
            </Link>
          )}
        </nav>
      )}
    </>
  );
}

export default MobileMenu;
