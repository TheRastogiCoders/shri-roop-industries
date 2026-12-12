"use client";

import { useRef, useState, type FormEvent } from "react";
import { company, materialOptions } from "@/lib/site";

type Fields = {
  name: string;
  phone: string;
  material: string;
  quantity: string;
  message: string;
};

type Errors = Partial<Record<keyof Fields, string>>;
type Status = "idle" | "sending" | "success" | "error";

const empty: Fields = {
  name: "",
  phone: "",
  material: "",
  quantity: "",
  message: "",
};

const ACCESS_KEY =
  process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim() ||
  "25179d3c-e1de-4e7f-bfcc-91b70a5bc790";

function oneLine(value: string) {
  return value.replace(/\s+/g, " ").trim();
}

function buildMessage(values: Fields) {
  return [
    "Enquiry: Shri Roop Industries Pvt. Ltd.",
    `Name: ${oneLine(values.name)}`,
    `Phone: ${oneLine(values.phone)}`,
    `Material: ${oneLine(values.material)}`,
    `Approximate quantity: ${oneLine(values.quantity) || "Not stated"}`,
    `Note: ${values.message.trim() || "None"}`,
  ].join("\n");
}

export function EnquiryForm() {
  const [fields, setFields] = useState<Fields>(empty);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [statusMessage, setStatusMessage] = useState("");
  const nameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const materialRef = useRef<HTMLSelectElement>(null);
  const botRef = useRef<HTMLInputElement>(null);

  function update<K extends keyof Fields>(key: K, value: Fields[K]) {
    setFields((current) => ({ ...current, [key]: value }));
  }

  function validate(values: Fields) {
    const next: Errors = {};
    if (oneLine(values.name).length < 2) {
      next.name = "Enter your name.";
    }
    const digits = values.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 13) {
      next.phone = "Enter a phone number we can reach you on.";
    }
    if (!values.material) {
      next.material = "Choose a material.";
    }
    if (values.message.trim().length > 1000) {
      next.message = "Keep the note under 1000 characters.";
    }
    return next;
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const next = validate(fields);
    setErrors(next);
    if (Object.keys(next).length > 0) {
      if (next.name) {
        nameRef.current?.focus();
      } else if (next.phone) {
        phoneRef.current?.focus();
      } else if (next.material) {
        materialRef.current?.focus();
      }
      return;
    }

    if (botRef.current?.checked) {
      setStatus("success");
      setStatusMessage("Enquiry sent. We will get back to you shortly.");
      setFields(empty);
      return;
    }

    setStatus("sending");
    setStatusMessage("");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Enquiry from ${oneLine(fields.name)}, ${oneLine(fields.material)}`,
          from_name: company.shortName,
          name: oneLine(fields.name),
          phone: oneLine(fields.phone),
          material: oneLine(fields.material),
          quantity: oneLine(fields.quantity) || "Not stated",
          message: buildMessage(fields),
        }),
      });

      const data = (await response.json()) as {
        success?: boolean;
        message?: string;
      };

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Could not send the enquiry.");
      }

      setStatus("success");
      setStatusMessage("Enquiry sent. We will get back to you shortly.");
      setFields(empty);
      setErrors({});
    } catch (error) {
      setStatus("error");
      setStatusMessage(
        error instanceof Error
          ? error.message
          : "Could not send the enquiry. Try again, or call us.",
      );
    }
  }

  const sending = status === "sending";

  return (
    <div className="enquiry">
      <h2>Send an enquiry</h2>
      <p className="form-note">
        Tell us what copper or aluminium you are bringing. We will reply by
        phone or WhatsApp at {company.phoneDisplay}. A rate is confirmed only
        after on-site inspection and weighment at Samalkha.
      </p>
      <form onSubmit={onSubmit} noValidate>
        <input
          ref={botRef}
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          className="sr-only"
          aria-hidden="true"
        />
        <div className="form-grid">
          <div className={errors.name ? "field has-error" : "field"}>
            <label htmlFor="name">Name</label>
            <input
              id="name"
              ref={nameRef}
              name="name"
              autoComplete="name"
              value={fields.name}
              maxLength={80}
              disabled={sending}
              aria-invalid={errors.name ? true : undefined}
              aria-describedby={errors.name ? "name-error" : undefined}
              onChange={(event) => update("name", event.target.value)}
            />
            {errors.name ? (
              <p id="name-error" className="field-error">
                {errors.name}
              </p>
            ) : null}
          </div>
          <div className={errors.phone ? "field has-error" : "field"}>
            <label htmlFor="phone">Phone</label>
            <input
              id="phone"
              ref={phoneRef}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="10-digit mobile"
              value={fields.phone}
              maxLength={20}
              disabled={sending}
              aria-invalid={errors.phone ? true : undefined}
              aria-describedby={errors.phone ? "phone-error" : undefined}
              onChange={(event) => update("phone", event.target.value)}
            />
            {errors.phone ? (
              <p id="phone-error" className="field-error">
                {errors.phone}
              </p>
            ) : null}
          </div>
          <div className={errors.material ? "field has-error" : "field"}>
            <label htmlFor="material">Material</label>
            <select
              id="material"
              ref={materialRef}
              name="material"
              value={fields.material}
              disabled={sending}
              aria-invalid={errors.material ? true : undefined}
              aria-describedby={errors.material ? "material-error" : undefined}
              onChange={(event) => update("material", event.target.value)}
            >
              <option value="">Select a material</option>
              {materialOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            {errors.material ? (
              <p id="material-error" className="field-error">
                {errors.material}
              </p>
            ) : null}
          </div>
          <div className="field">
            <label htmlFor="quantity">Approximate quantity</label>
            <input
              id="quantity"
              name="quantity"
              placeholder="e.g. 800 kg or one tempo"
              value={fields.quantity}
              maxLength={80}
              disabled={sending}
              onChange={(event) => update("quantity", event.target.value)}
            />
          </div>
          <div
            className={
              errors.message ? "field field-span has-error" : "field field-span"
            }
          >
            <label htmlFor="message">Note</label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={fields.message}
              maxLength={1000}
              disabled={sending}
              placeholder="Form, condition, and whether the lot is already at the office."
              aria-invalid={errors.message ? true : undefined}
              aria-describedby={errors.message ? "message-error" : undefined}
              onChange={(event) => update("message", event.target.value)}
            />
            {errors.message ? (
              <p id="message-error" className="field-error">
                {errors.message}
              </p>
            ) : null}
          </div>
        </div>
        <div className="actions form-actions">
          <button className="btn btn-copper" type="submit" disabled={sending}>
            {sending ? "Sending…" : "Send enquiry"}
          </button>
          <a
            className="btn btn-line"
            href={`https://wa.me/${company.phoneWhatsApp}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            WhatsApp
          </a>
        </div>
      </form>
      <p
        className={
          status === "error"
            ? "form-status form-status-error"
            : status === "success"
              ? "form-status form-status-success"
              : "sr-only"
        }
        aria-live="polite"
      >
        {statusMessage}
      </p>
    </div>
  );
}
