"use client";

import { useState } from "react";
import type { FormEvent } from "react";
import type { Member } from "./member.data";

/** The guest's own details and password. Design only: nothing is stored yet. */
export function ProfileForms({ member }: { member: Member }) {
  const [saved, setSaved] = useState("");
  const [passwordNotice, setPasswordNotice] = useState("");

  const onDetails = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const email = new FormData(event.currentTarget).get("email");
    setSaved(email === member.email ? "Your details are saved." : `Saved. Open the link we sent to ${email} to confirm your new email.`);
  };

  const onPassword = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    if (values.get("password") !== values.get("repeat")) return setPasswordNotice("The two new passwords are not the same.");
    form.reset();
    setPasswordNotice("Your password is changed.");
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
        <div className="dcv-acc-actions">
          <button type="submit" className="dcv-btn">SAVE DETAILS</button>
          {saved && <p className="dcv-notice" role="status">{saved}</p>}
        </div>
      </form>

      <form className="dcv-acc-card" onSubmit={onPassword}>
        <h2>Change password</h2>
        <div className="dcv-formgrid">
          <label className="dcv-field-label dcv-wide">
            Current password
            <input name="current" type="password" autoComplete="current-password" required />
          </label>
          <label className="dcv-field-label">
            New password
            <input name="password" type="password" autoComplete="new-password" minLength={8} placeholder="At least 8 characters" required />
          </label>
          <label className="dcv-field-label">
            Repeat new password
            <input name="repeat" type="password" autoComplete="new-password" minLength={8} required />
          </label>
        </div>
        <div className="dcv-acc-actions">
          <button type="submit" className="dcv-btn">CHANGE PASSWORD</button>
          {passwordNotice && <p className="dcv-notice" role="status">{passwordNotice}</p>}
        </div>
      </form>
    </>
  );
}
