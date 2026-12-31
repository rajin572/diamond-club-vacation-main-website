"use client";

import { useState, useTransition } from "react";
import type { ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import { LogIn } from "lucide-react";
import { runAction } from "@/lib/api-result";
import { FORGOT_PASSWORD_HREF, MEMBER_AREA_LIVE, SIGN_UP_HREF } from "@/lib/member-area";
import { loginUser } from "@/service/AuthService/AuthServiceAPi";
import { AuthCard } from "./AuthCard";
import { PasswordInput } from "./PasswordInput";

interface LoginViewProps {
  /** Show the Guettaway branding on any domain (the Guettaway domain itself is detected by CSS from <html data-site>). */
  forceGuettaway?: boolean;
  /** Why the visitor was sent here: a key of NOTICES. */
  notice?: string;
}

const NOTICES: Record<string, string> = {
  email: "Your email is confirmed. You can now log in.",
  password: "Your password is changed. Please log in with the new one.",
};

/** Login page of the members. While the member area is off (`MEMBER_AREA_LIVE`) it only says that the login is coming soon. */
export function LoginView({ forceGuettaway, notice: reason = "" }: LoginViewProps) {
  const [values, setValues] = useState({ username: "", password: "" });
  const [notice, setNotice] = useState(NOTICES[reason] ?? "");
  const [isSending, startSending] = useTransition();
  const brandQuery = forceGuettaway ? "?brand=guettaway" : "";

  const onField = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!MEMBER_AREA_LIVE) return setNotice("Member login is coming soon.");
    startSending(async () => {
      // When it works the action opens the member area
      const result = await runAction(() => loginUser(values));
      if (!result.success) setNotice(result.message);
    });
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
            <PasswordInput
              name="password"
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

        <button type="submit" className="dcv-btn dcv-login-submit" disabled={isSending}>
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
