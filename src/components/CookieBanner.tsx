"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

const STORAGE_KEY = "sri-cookie-consent";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(STORAGE_KEY) === "accepted") {
        return;
      }
    } catch {
      // Show the banner if storage is unavailable.
    }
    setVisible(true);
  }, []);

  useEffect(() => {
    document.body.classList.toggle("cookies-open", visible);
    return () => {
      document.body.classList.remove("cookies-open");
    };
  }, [visible]);

  function accept() {
    try {
      window.localStorage.setItem(STORAGE_KEY, "accepted");
    } catch {
      // Still dismiss for this session.
    }
    setVisible(false);
  }

  if (!visible) {
    return null;
  }

  return (
    <div
      className="cookie-banner"
      role="dialog"
      aria-live="polite"
      aria-label="Cookie notice"
    >
      <div className="cookie-banner-inner">
        <p>
          We use cookies to keep the site working smoothly and to remember
          your preferences. See our{" "}
          <Link href="/cookies">Cookie Policy</Link> and{" "}
          <Link href="/privacy">Privacy Policy</Link>. By continuing, you
          accept our use of cookies.
        </p>
        <button type="button" className="btn btn-copper" onClick={accept}>
          Accept cookies
        </button>
      </div>
    </div>
  );
}
