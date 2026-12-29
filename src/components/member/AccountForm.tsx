"use client";

import { useState } from "react";
import type { FormEvent, InputHTMLAttributes } from "react";
import Link from "next/link";
import { AuthCard } from "@/components/login/AuthCard";
import { GUETTAWAY_LOGIN_HREF, LOGIN_HREF } from "@/lib/routes";

type Field = InputHTMLAttributes<HTMLInputElement> & { name: string; label: string };

const NEW_PASSWORD: Field[] = [
  { name: "password", label: "Password", type: "password", autoComplete: "new-password", minLength: 8, placeholder: "At least 8 characters" },
  { name: "repeat", label: "Repeat password", type: "password", autoComplete: "new-password", minLength: 8, placeholder: "Enter it again" },
];
const EMAIL: Field = { name: "email", label: "Email", type: "email", autoComplete: "email", placeholder: "Enter your email" };

const FORMS = {
  "sign-up": {
    title: "Create account",
    lead: "Follow your bookings and requests in one place.",
    fields: [
      { name: "fullName", label: "Full name", autoComplete: "name", placeholder: "Enter your full name" },
      EMAIL,
      { name: "username", label: "Username", autoComplete: "username", placeholder: "Choose a username" },
      ...NEW_PASSWORD,
    ] as Field[],
    button: "CREATE ACCOUNT",
    doneTitle: "Check your email",
    done: (email: string) => `We sent a link to ${email}. Open it within 24 hours to finish your account, then log in.`,
  },
  "forgot-password": {
    title: "Forgot password",
    lead: "Enter your email and we will send you a link to choose a new password.",
    fields: [EMAIL] as Field[],
    button: "SEND LINK",
    doneTitle: "Check your email",
    // The same answer whether the account exists or not, so nobody can find out who has one.
    done: (email: string) => `If there is an account for ${email}, a link is on its way. It works for 1 hour.`,
  },
  "set-password": {
    title: "New password",
    lead: "Choose a new password for your account.",
    fields: NEW_PASSWORD,
    button: "SAVE PASSWORD",
    doneTitle: "Password saved",
    done: () => "You can now log in with your new password.",
  },
};

/** The sign-up and password pages. Design only: nothing is sent or stored yet. */
export function AccountForm({ kind, forceGuettaway }: { kind: keyof typeof FORMS; forceGuettaway?: boolean }) {
  const form = FORMS[kind];
  const [email, setEmail] = useState<string | null>(null);
  const [error, setError] = useState("");
  const isDone = email !== null;

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = new FormData(event.currentTarget);
    if (values.get("password") !== values.get("repeat")) return setError("The two passwords are not the same.");
    setEmail(String(values.get("email") ?? ""));
  };

  return (
    <AuthCard forceGuettaway={forceGuettaway} title={isDone ? form.doneTitle : form.title} lead={isDone ? form.done(email) : form.lead}>
      {!isDone && (
        <form onSubmit={onSubmit}>
          <div className="dcv-formgrid dcv-login-fields">
            {form.fields.map(({ label, ...input }) => (
              <label key={input.name} className="dcv-field-label dcv-wide">
                {label}
                <input {...input} required />
              </label>
            ))}
          </div>
          {error && <p className="dcv-notice" role="alert" style={{ marginTop: 16 }}>{error}</p>}
          <button type="submit" className="dcv-btn dcv-login-submit">{form.button}</button>
        </form>
      )}
      <p className="dcv-login-links">
        <Link href={forceGuettaway ? GUETTAWAY_LOGIN_HREF : LOGIN_HREF}>Back to login</Link>
      </p>
    </AuthCard>
  );
}
