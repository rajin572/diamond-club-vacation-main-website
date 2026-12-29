import type { ReactNode } from "react";
import Image from "next/image";
import { AllImages } from "../../../public/images/AllImages";

interface AuthCardProps {
  /** Show the Guettaway branding on any domain (the Guettaway domain itself is detected by CSS from <html data-site>). */
  forceGuettaway?: boolean;
  title: string;
  lead: string;
  children: ReactNode;
}

/**
 * The card of the login, sign-up and password pages: a photo beside the form.
 * Diamond Club Vacations shows the Diamond Club logo; Guettaway shows its own logo with "Diamond Club Production".
 * Which one is visible is decided by CSS (see design.css), so the right brand is there before React loads.
 */
export function AuthCard({ forceGuettaway, title, lead, children }: AuthCardProps) {
  return (
    <div className={`dcv-login${forceGuettaway ? " dcv-login--guettaway" : ""}`}>
      <div className="dcv-login-card">
        <div className="dcv-login-art" aria-hidden="true">
          <Image className="dcv-login-art-dc" src={AllImages.inquirySource01} alt="" fill sizes="(max-width: 900px) 0px, 560px" />
          <Image className="dcv-login-art-guettaway" src={AllImages.guettawayMain1} alt="" fill sizes="(max-width: 900px) 0px, 560px" />
        </div>

        <div className="dcv-login-panel">
          <div className="dcv-login-brand dcv-login-brand-dc">
            <Image src={AllImages.logo} alt="Diamond Club Vacations" width={54} height={54} priority className="dcv-brand-badge" />
            <span className="dcv-brand-divider" aria-hidden="true" />
            <div className="dcv-brand-text">
              <span className="dcv-brand-title">DIAMOND CLUB</span>
              <span className="dcv-brand-sub">VACATIONS</span>
            </div>
          </div>
          <div className="dcv-login-brand dcv-login-brand-guettaway">
            <Image src={AllImages.guettawayLogo} alt="Guettaway" width={42} height={52} priority className="dcv-brand-seal" />
            <span className="dcv-brand-divider" aria-hidden="true" />
            <div className="dcv-brand-text">
              <span className="dcv-brand-title">A DIAMOND CLUB</span>
              <span className="dcv-brand-sub">PRODUCTION</span>
            </div>
          </div>

          <h1>{title}</h1>
          <p className="dcv-login-lead">{lead}</p>
          {children}
        </div>
      </div>
    </div>
  );
}
