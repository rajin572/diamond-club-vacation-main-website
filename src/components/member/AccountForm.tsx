"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import type { FormEvent, InputHTMLAttributes } from "react";
import Link from "next/link";
import { AuthCard } from "@/components/login/AuthCard";
import { PasswordInput } from "@/components/login/PasswordInput";
import { runAction, type ApiFailure, type ApiResult } from "@/lib/api-result";
import { FORGOT_PASSWORD_HREF, SIGN_UP_HREF } from "@/lib/member-area";
import { GUETTAWAY_LOGIN_HREF, LOGIN_HREF } from "@/lib/routes";
import { forgetPassword, registerUser, resetPassword, verifyEmail } from "@/service/AuthService/AuthServiceAPi";

type Field = InputHTMLAttributes<HTMLInputElement> & { name: string; label: string };
type Values = Record<"fullName" | "email" | "username" | "password" | "repeat", string>;

interface Form {
  title: string;
  lead: string;
  fields: Field[];
  button: string;
  /** `token` is the one behind `#token=` in the emailed link, for the two pages with `isFromLink`. */
  send: (values: Values, token: string) => Promise<ApiResult>;
  doneTitle?: string;
  done?: (email: string) => string;
  isFromLink?: boolean;
  /** Offered when the link is used or too old. */
  again?: { label: string; href: string };
}

const NEW_PASSWORD: Field[] = [
  { name: "password", label: "Password", type: "password", autoComplete: "new-password", minLength: 8, placeholder: "At least 8 characters" },
  { name: "repeat", label: "Repeat password", type: "password", autoComplete: "new-password", minLength: 8, placeholder: "Enter it again" },
];
const EMAIL: Field = { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "Enter your email" };
const USERNAME: Field = { name: "username", label: "Username", autoComplete: "username", placeholder: "Choose a username" };

const FORMS: Record<"sign-up" | "verify-email" | "forgot-password" | "set-password", Form> = {
  "sign-up": {
    title: "Create account",
    lead: "Follow your bookings and requests in one place.",
    fields: [{ name: "fullName", label: "Full name", autoComplete: "name", placeholder: "Enter your full name" }, EMAIL, USERNAME, ...NEW_PASSWORD],
    button: "CREATE ACCOUNT",
    send: ({ fullName, email, username, password }) => registerUser({ fullName, email, username, password }),
    doneTitle: "Check your email",
    done: (email) => `We sent a link to ${email}. Open it within 24 hours to finish your account, then log in.`,
  },
  "verify-email": {
    title: "Confirm your email",
    lead: "Enter the password of your account to confirm your email.",
    fields: [{ name: "password", label: "Password", type: "password", autoComplete: "current-password", placeholder: "Enter your password" }],
    button: "CONFIRM EMAIL",
    // When it works the action opens the login page
    send: ({ password, username }, token) => verifyEmail({ token, password, username }),
    isFromLink: true,
    again: { label: "Create account again", href: SIGN_UP_HREF },
  },
  "forgot-password": {
    title: "Forgot password",
    lead: "Enter your email and we will send you a link to choose a new password.",
    fields: [EMAIL],
    button: "SEND LINK",
    send: ({ email }) => forgetPassword({ email }),
    doneTitle: "Check your email",
    // The same answer whether the account exists or not, so nobody can find out who has one.
    done: (email) => `If there is an account for ${email}, a link is on its way. It works for 1 hour.`,
  },
  "set-password": {
    title: "New password",
    lead: "Choose a new password for your account.",
    fields: NEW_PASSWORD,
    button: "SAVE PASSWORD",
    send: ({ password, repeat }, token) => resetPassword({ token, newPassword: password, confirmPassword: repeat }),
    doneTitle: "Password saved",
    done: () => "You can now log in with your new password.",
    isFromLink: true,
    again: { label: "Send a new link", href: FORGOT_PASSWORD_HREF },
  },
};

const problem = (message: string, status = 400): ApiFailure => ({ success: false, status, message });

/** The sign-up, email and password pages. */
export function AccountForm({ kind, forceGuettaway }: { kind: keyof typeof FORMS; forceGuettaway?: boolean }) {
  const form = FORMS[kind];
  const [doneEmail, setDoneEmail] = useState<string | null>(null);
  const [failure, setFailure] = useState<ApiFailure | null>(null);
  const [isUsernameTaken, setIsUsernameTaken] = useState(false);
  const [isSending, startSending] = useTransition();
  const token = useRef("");
  const isDone = doneEmail !== null;

  useEffect(() => {
    if (!form.isFromLink) return;
    const inAddress = new URLSearchParams(window.location.hash.slice(1)).get("token");
    if (!inAddress) return;
    token.current = inAddress;
    // Out of the address, so it is not left in the history or on the screen. After the router's own first update, which would put it back.
    setTimeout(() => window.history.replaceState(null, "", window.location.pathname + window.location.search));
  }, [form.isFromLink]);

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget)) as Values;
    if ("repeat" in values && values.password !== values.repeat) return setFailure(problem("The two passwords are not the same.", 0));
    if (form.isFromLink && !token.current) return setFailure(problem("Please open the link in the email again."));
    startSending(async () => {
      const result = await runAction(() => form.send(values, token.current));
      if (result.success) return setDoneEmail(values.email ?? "");
      setFailure(result);
      // Only the username: the link of the email still works with another one
      setIsUsernameTaken(result.status === 409);
    });
  };

  // The sign-up has the field already; the page of the link asks for it only when somebody took the username in the meantime
  const fields = isUsernameTaken && !form.fields.includes(USERNAME) ? [USERNAME, ...form.fields] : form.fields;
  const canAskAgain = form.again && (failure?.status === 400 || failure?.status === 401);

  return (
    <AuthCard forceGuettaway={forceGuettaway} title={isDone ? form.doneTitle! : form.title} lead={isDone ? form.done!(doneEmail) : form.lead}>
      {!isDone && (
        <form onSubmit={onSubmit}>
          <div className="dcv-formgrid dcv-login-fields">
            {fields.map(({ label, ...input }) => {
              const Input = input.type === "password" ? PasswordInput : "input";
              const hasProblem = isUsernameTaken && input.name === "username";
              return (
                <label key={input.name} className="dcv-field-label dcv-wide">
                  {label}
                  <Input {...input} required aria-invalid={hasProblem || undefined} />
                  {hasProblem && <span className="dcv-field-error" role="alert">{failure?.message}</span>}
                </label>
              );
            })}
          </div>
          {failure && !isUsernameTaken && (
            <p className="dcv-notice" role="alert" style={{ marginTop: 16 }}>
              {failure.message} {canAskAgain && <Link className="dcv-link" href={`${form.again!.href}${forceGuettaway ? "?brand=guettaway" : ""}`}>{form.again!.label}</Link>}
            </p>
          )}
          <button type="submit" className="dcv-btn dcv-login-submit" disabled={isSending}>{form.button}</button>
        </form>
      )}
      <p className="dcv-login-links">
        <Link href={forceGuettaway ? GUETTAWAY_LOGIN_HREF : LOGIN_HREF}>Back to login</Link>
      </p>
    </AuthCard>
  );
}
