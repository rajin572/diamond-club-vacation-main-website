"use client";

import { useState, type InputHTMLAttributes } from "react";
import { Eye, EyeOff } from "lucide-react";

/** A password field with a button that shows what was typed. */
export function PasswordInput(props: Omit<InputHTMLAttributes<HTMLInputElement>, "type">) {
  const [isShown, setIsShown] = useState(false);
  const Icon = isShown ? EyeOff : Eye;
  return (
    <span className="dcv-password">
      <input {...props} type={isShown ? "text" : "password"} />
      <button type="button" aria-label={isShown ? "Hide password" : "Show password"} aria-pressed={isShown} onClick={() => setIsShown(!isShown)}>
        <Icon size={20} aria-hidden="true" />
      </button>
    </span>
  );
}
