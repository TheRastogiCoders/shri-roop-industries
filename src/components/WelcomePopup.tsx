"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState } from "react";
import { company, purity } from "@/lib/site";

const STORAGE_KEY = "sri-welcome-popup";

function markSeen() {
  try {
    window.localStorage.setItem(STORAGE_KEY, "seen");
  } catch {
    // Still close for this session.
  }
}

export function WelcomePopup() {
  const [open, setOpen] = useState(false);
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === "seen") {
        return;
      }
    } catch {
      // Show once per session if storage fails.
    }

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = window.setTimeout(() => setOpen(true), reduce ? 0 : 700);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.body.classList.add("popup-open");
    closeRef.current?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        markSeen();
        setOpen(false);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove("popup-open");
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  function dismiss() {
    markSeen();
    setOpen(false);
  }

  if (!open) {
    return null;
  }

  return (
    <div className="site-popup" role="presentation">
      <button
        type="button"
        className="site-popup-backdrop"
        aria-label="Close welcome message"
        onClick={dismiss}
      />
      <div
        className="site-popup-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          type="button"
          className="site-popup-close"
          ref={closeRef}
          onClick={dismiss}
          aria-label="Close"
        >
          ×
        </button>
        <p className="kicker kicker-on-dark">Welcome</p>
        <h2 id={titleId}>{company.shortName}</h2>
        <p>
          Procurement of lal maal (copper millberry), telewire, and armature at{" "}
          {purity} purity, graded with care,
          settled with clarity at our Panipat office. Call{" "}
          {company.phoneDisplay}.
        </p>
        <div className="site-popup-actions">
          <Link className="btn btn-copper" href="/contact" onClick={dismiss}>
            Contact Our Team
          </Link>
          <a className="btn btn-ghost" href={`tel:${company.phoneTel}`}>
            Call now
          </a>
          <button type="button" className="btn btn-ghost" onClick={dismiss}>
            Continue browsing
          </button>
        </div>
      </div>
    </div>
  );
}
