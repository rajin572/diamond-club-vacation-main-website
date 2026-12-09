"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown } from "lucide-react";

interface Option {
  value: string;
  /** The Friday and the Sunday, as text. */
  from: string;
  to: string;
}

/** "Dec 11, 2026   to   Dec 13, 2026": a wider gap around the "to" (client 2026-12-09). */
function Dates({ option }: { option: Option }) {
  return (
    <>
      {option.from} <span className="dcv-bk-to">to</span> {option.to}
    </>
  );
}

/**
 * The Shabbat weekend list. The browser's own list cannot be made smaller, so this is a small one: about six rows are shown
 * and the rest scrolls (client 2026-12-09). It works with the mouse and the keyboard (arrows, Home, End, Enter, Escape).
 */
export function CasaNizucWeekendSelect({ label, value, options, onChange }: { label: string; value: string; options: Option[]; onChange: (value: string) => void }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLUListElement>(null);
  const selected = Math.max(0, options.findIndex((option) => option.value === value));

  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open]);

  // Keep the highlighted row in view while the list is open.
  useEffect(() => {
    if (open) list.current?.children[active]?.scrollIntoView({ block: "nearest" });
  }, [open, active]);

  const openList = () => {
    setActive(selected);
    setOpen(true);
  };

  const choose = (index: number) => {
    onChange(options[index].value);
    setOpen(false);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    const last = options.length - 1;
    if (event.key === "Escape") return setOpen(false);
    if (event.key === "Tab") return setOpen(false);
    if (!open) {
      if (["ArrowDown", "ArrowUp", "Enter", " "].includes(event.key)) {
        event.preventDefault();
        openList();
      }
      return;
    }
    const move = { ArrowDown: Math.min(active + 1, last), ArrowUp: Math.max(active - 1, 0), Home: 0, End: last }[event.key];
    if (move !== undefined) {
      event.preventDefault();
      setActive(move);
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      choose(active);
    }
  };

  return (
    <div className="dcv-field-label dcv-bk-fields dcv-bk-weekend" ref={root}>
      {/* Not shown (client 2026-12-09), but screen readers still read it */}
      <span id={`${id}-label`} className="sr-only">
        {label}
      </span>
      <button
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        aria-labelledby={`${id}-label`}
        aria-activedescendant={open ? `${id}-${active}` : undefined}
        onClick={() => (open ? setOpen(false) : openList())}
        onKeyDown={onKeyDown}
      >
        <span>
          <Dates option={options[selected]} />
        </span>
        <ChevronDown size={18} aria-hidden="true" />
      </button>
      {/* data-lenis-prevent: the page's smooth scroll would take the mouse wheel and the list would not scroll */}
      {open && (
        <ul id={`${id}-list`} role="listbox" aria-labelledby={`${id}-label`} ref={list} data-lenis-prevent>
          {options.map((option, index) => (
            <li
              key={option.value}
              id={`${id}-${index}`}
              role="option"
              aria-selected={index === selected}
              className={index === active ? "dcv-on" : undefined}
              onPointerEnter={() => setActive(index)}
              onClick={() => choose(index)}
            >
              <Dates option={option} />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
