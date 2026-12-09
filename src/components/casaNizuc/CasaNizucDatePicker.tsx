"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent } from "react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";
import { addDays, isoDate, niceDate } from "./casaNizucBookingRules";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

const monthOf = (value: string) => value.slice(0, 7);
const parts = (value: string) => value.split("-").map(Number) as [number, number, number];

/** The first day of the month `count` months from `month` (yyyy-mm). */
function addMonths(month: string, count: number): string {
  const [year, number] = parts(`${month}-01`);
  return isoDate(new Date(year, number - 1 + count, 1, 12)).slice(0, 7);
}

/** The same day of another month, or its last day when that month is shorter. */
function shiftMonth(value: string, count: number): string {
  const [year, number, day] = parts(value);
  const target = new Date(year, number - 1 + count, 1, 12);
  const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  return isoDate(new Date(target.getFullYear(), target.getMonth(), Math.min(day, last), 12));
}

interface MonthProps {
  value: string;
  min: string;
  today: string;
  label: string;
  onPick: (value: string) => void;
  onClose: () => void;
}

/** The month shown when the calendar opens. It is mounted on opening, so its month and focused day start from the chosen date every time. */
function Month({ value, min, today, label, onPick, onClose }: MonthProps) {
  const [view, setView] = useState(monthOf(value));
  const [focus, setFocus] = useState(value);
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    grid.current?.querySelector<HTMLElement>(`[data-date="${focus}"]`)?.focus();
  }, [focus, view]);

  const [year, month] = parts(`${view}-01`);
  const lead = new Date(year, month - 1, 1, 12).getDay();
  const count = new Date(year, month, 0).getDate();
  const tabbable = monthOf(focus) === view ? focus : `${view}-01`;
  const canGoBack = addMonths(view, -1) >= monthOf(min);

  const moveTo = (date: string) => {
    setFocus(date);
    setView(monthOf(date));
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "Escape") {
      event.preventDefault();
      return onClose();
    }
    const weekday = new Date(`${focus}T12:00:00`).getDay();
    const next: Record<string, string> = {
      ArrowLeft: addDays(focus, -1),
      ArrowRight: addDays(focus, 1),
      ArrowUp: addDays(focus, -7),
      ArrowDown: addDays(focus, 7),
      Home: addDays(focus, -weekday),
      End: addDays(focus, 6 - weekday),
      PageUp: shiftMonth(focus, -1),
      PageDown: shiftMonth(focus, 1),
    };
    if (next[event.key]) {
      event.preventDefault();
      moveTo(next[event.key]);
    }
  };

  return (
    <div className="dcv-bk-cal" role="dialog" aria-label={`Choose ${label.toLowerCase()}`} onKeyDown={onKeyDown}>
      <div className="dcv-bk-cal-head">
        <button type="button" aria-label="Previous month" aria-disabled={!canGoBack} onClick={() => canGoBack && setView(addMonths(view, -1))}>
          <ChevronLeft size={18} aria-hidden="true" />
        </button>
        <strong aria-live="polite">{new Date(year, month - 1, 1, 12).toLocaleDateString("en-US", { month: "long", year: "numeric" })}</strong>
        <button type="button" aria-label="Next month" onClick={() => setView(addMonths(view, 1))}>
          <ChevronRight size={18} aria-hidden="true" />
        </button>
      </div>
      <div className="dcv-bk-cal-days" ref={grid} role="group">
        {WEEKDAYS.map((day) => (
          <span key={day} aria-hidden="true">
            {day}
          </span>
        ))}
        {Array.from({ length: lead }, (_, blank) => (
          <i key={`blank-${blank}`} />
        ))}
        {Array.from({ length: count }, (_, index) => {
          const date = `${view}-${String(index + 1).padStart(2, "0")}`;
          const disabled = date < min;
          return (
            <button
              key={date}
              type="button"
              data-date={date}
              tabIndex={date === tabbable ? 0 : -1}
              aria-disabled={disabled}
              aria-pressed={date === value}
              aria-label={niceDate(date)}
              className={[date === value ? "dcv-on" : "", date === today ? "dcv-today" : ""].join(" ").trim() || undefined}
              onClick={() => !disabled && onPick(date)}
            >
              {index + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}

interface DatePickerProps {
  label: string;
  value: string;
  /** The first date that can be chosen. */
  min: string;
  today: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onChange: (value: string) => void;
}

/**
 * A date box with a small calendar in the site's design instead of the browser's own one (client 2026-12-09).
 * The parent says which calendar is open, so choosing a start date can open the end date's calendar. Works with the mouse and the
 * keyboard (arrows, Home, End, Page Up, Page Down, Escape).
 */
export function CasaNizucDatePicker({ label, value, min, today, open, onOpenChange, onChange }: DatePickerProps) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const close = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) onOpenChange(false);
    };
    document.addEventListener("pointerdown", close);
    return () => document.removeEventListener("pointerdown", close);
  }, [open, onOpenChange]);

  return (
    <div className="dcv-field-label dcv-bk-date" ref={root}>
      <span id={`${id}-label`}>{label}</span>
      <button type="button" ref={trigger} aria-haspopup="dialog" aria-expanded={open} aria-labelledby={`${id}-label ${id}-value`} onClick={() => onOpenChange(!open)}>
        <span id={`${id}-value`}>{niceDate(value)}</span>
        <CalendarDays size={18} aria-hidden="true" />
      </button>
      {open && (
        <Month
          value={value}
          min={min}
          today={today}
          label={label}
          onPick={(date) => {
            // Closed first: the parent's onChange may open another calendar.
            onOpenChange(false);
            onChange(date);
            trigger.current?.focus();
          }}
          onClose={() => {
            onOpenChange(false);
            trigger.current?.focus();
          }}
        />
      )}
    </div>
  );
}
