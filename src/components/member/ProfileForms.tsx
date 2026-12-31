"use client";

import { useState, useTransition } from "react";
import type { FormEvent } from "react";
import { PasswordInput } from "@/components/login/PasswordInput";
import { runAction } from "@/lib/api-result";
import { changeUserPassword, deleteMyAccount, updateMyDetails } from "@/service/AuthService/AuthServiceAPi";
import type { Member } from "./member.data";

/** The guest's own details and password, and the end of the account. */
export function ProfileForms({ member }: { member: Member }) {
  const [saved, setSaved] = useState("");
  const [passwordNotice, setPasswordNotice] = useState("");
  const [deleteNotice, setDeleteNotice] = useState("");
  const [isSending, startSending] = useTransition();

  const onDetails = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form)) as Record<"fullName" | "email" | "phone", string>;
    // Only what changed: the old email would call off a new one that waits for its link
    const changes = Object.fromEntries(Object.entries(values).filter(([key, value]) => value !== member[key as keyof typeof values]));
    if (Object.keys(changes).length === 0) return setSaved("Your details are saved.");
    startSending(async () => {
      const result = await runAction(() => updateMyDetails(changes));
      setSaved(result.success ? "Your details are saved." : result.message);
      // The old email counts until the link in the new mailbox is opened (see the notice under the fields)
      if (result.success) (form.elements.namedItem("email") as HTMLInputElement).value = result.data.email;
    });
  };

  const onPassword = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(event.currentTarget)) as Record<"current" | "password" | "repeat", string>;
    if (values.password !== values.repeat) return setPasswordNotice("The two new passwords are not the same.");
    startSending(async () => {
      // When it works every session ends, and the action opens the login page
      const result = await runAction(() => changeUserPassword({ oldPassword: values.current, newPassword: values.password, confirmPassword: values.repeat }));
      if (!result.success) setPasswordNotice(result.message);
    });
  };

  const onDelete = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const password = String(new FormData(event.currentTarget).get("password"));
    startSending(async () => {
      const result = await runAction(() => deleteMyAccount({ password }));
      if (!result.success) setDeleteNotice(result.message);
    });
  };

  return (
    <>
      <form className="dcv-acc-card" onSubmit={onDetails}>
        <h2>Personal details</h2>
        <div className="dcv-formgrid">
          <label className="dcv-field-label">
            Full name
            <input name="fullName" autoComplete="name" defaultValue={member.fullName} required />
          </label>
          <label className="dcv-field-label">
            Username
            <input defaultValue={member.username} readOnly />
          </label>
          <label className="dcv-field-label">
            Email
            <input name="email" type="email" autoComplete="email" defaultValue={member.email} required />
          </label>
          <label className="dcv-field-label">
            Phone
            <input name="phone" type="tel" autoComplete="tel" defaultValue={member.phone} />
          </label>
        </div>
        {member.pendingEmail && (
          <p>
            We sent a link to {member.pendingEmail}. Until you open it, {member.email} stays.
          </p>
        )}
        <div className="dcv-acc-actions">
          <button type="submit" className="dcv-btn" disabled={isSending}>SAVE DETAILS</button>
          {saved && <p className="dcv-notice" role="status">{saved}</p>}
        </div>
      </form>

      <form className="dcv-acc-card" onSubmit={onPassword}>
        <h2>Change password</h2>
        <div className="dcv-formgrid">
          <label className="dcv-field-label dcv-wide">
            Current password
            <PasswordInput name="current" autoComplete="current-password" required />
          </label>
          <label className="dcv-field-label">
            New password
            <PasswordInput name="password" autoComplete="new-password" minLength={8} placeholder="At least 8 characters" required />
          </label>
          <label className="dcv-field-label">
            Repeat new password
            <PasswordInput name="repeat" autoComplete="new-password" minLength={8} required />
          </label>
        </div>
        <div className="dcv-acc-actions">
          <button type="submit" className="dcv-btn" disabled={isSending}>CHANGE PASSWORD</button>
          {passwordNotice && <p className="dcv-notice" role="status">{passwordNotice}</p>}
        </div>
      </form>

      <form className="dcv-acc-card" onSubmit={onDelete}>
        <h2>Delete my account</h2>
        <p>Your login and profile are deleted. Our team keeps your requests and bookings. This cannot be undone.</p>
        <div className="dcv-formgrid">
          <label className="dcv-field-label">
            Password
            <PasswordInput name="password" autoComplete="current-password" required />
          </label>
        </div>
        <div className="dcv-acc-actions">
          <button type="submit" className="dcv-btn dcv-btn--ghost" disabled={isSending}>DELETE MY ACCOUNT</button>
          {deleteNotice && <p className="dcv-notice" role="status">{deleteNotice}</p>}
        </div>
      </form>
    </>
  );
}
