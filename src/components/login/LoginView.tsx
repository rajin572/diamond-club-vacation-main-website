"use client";

import { useState } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import { LogIn } from "lucide-react";
import { FORGOT_PASSWORD_HREF, MEMBER_AREA_LIVE, SIGN_UP_HREF } from "@/lib/member-area";
import { AuthCard } from "./AuthCard";

interface LoginViewProps {
  /** Show the Guettaway branding on any domain (the Guettaway domain itself is detected by CSS from <html data-site>). */
  forceGuettaway?: boolean;
}

/**
 * Login page, design only (client 2026-10-29): nothing is sent anywhere yet. While the member area is being designed (`MEMBER_AREA_LIVE`) the button
 * does nothing; on the published sites it says that the login is coming soon.
 */
export function LoginView({ forceGuettaway }: LoginViewProps) {
  const [values, setValues] = useState({ username: "", password: "" });
  const [notice, setNotice] = useState("");
  const brandQuery = forceGuettaway ? "?brand=guettaway" : "";

  const onField = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    // While the member area is being designed the button does nothing (owner, 2026-12-29); open /dashboard by its address.
    if (!MEMBER_AREA_LIVE) setNotice("Member login is coming soon.");
  };

  return (
    <AuthCard forceGuettaway={forceGuettaway} title="Login" lead="Welcome back. Please sign in to your account.">
      <form onSubmit={onSubmit} noValidate>
        <div className="dcv-formgrid dcv-login-fields">
          <label className="dcv-field-label dcv-wide">
            Username
            <input
              name="username"
              autoComplete="username"
              placeholder="Enter your username"
              value={values.username}
              onChange={onField}
            />
          </label>
          <label className="dcv-field-label dcv-wide">
            Password
            <input
              name="password"
              type="password"
              autoComplete="current-password"
              placeholder="Enter your password"
              value={values.password}
              onChange={onField}
            />
          </label>
        </div>

        {notice && (
          <p className="dcv-notice" role="status" style={{ marginTop: 16 }}>
            {notice}
          </p>
        )}

        <button type="submit" className="dcv-btn dcv-login-submit">
          <LogIn size={16} />
          <span>LOGIN</span>
        </button>
      </form>
      {MEMBER_AREA_LIVE && (
        <p className="dcv-login-links">
          <Link href={`${FORGOT_PASSWORD_HREF}${brandQuery}`}>Forgot password?</Link>
          <Link href={`${SIGN_UP_HREF}${brandQuery}`}>Create account</Link>
        </p>
      )}
    </AuthCard>
  );
}

export default LoginView;
