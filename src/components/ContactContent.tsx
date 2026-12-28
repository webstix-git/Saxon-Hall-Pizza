"use client";

import { FormEvent, useState } from "react";
import Turnstile from "@/components/Turnstile";

type FieldKey = "name" | "phone" | "email" | "reason";

const EMPTY: Record<FieldKey, string> = {
  name: "",
  phone: "",
  email: "",
  reason: "",
};

const FIELD_LABELS: Record<FieldKey, string> = {
  name: "Name",
  phone: "Phone number",
  email: "Email",
  reason: "What can we help with?",
};

const REQUIRED_FIELDS: FieldKey[] = ["name", "phone", "email", "reason"];

function formatMissingFields(fields: string[]) {
  if (fields.length === 1) return fields[0];
  if (fields.length === 2) return `${fields[0]} and ${fields[1]}`;
  return `${fields.slice(0, -1).join(", ")}, and ${fields[fields.length - 1]}`;
}

export default function ContactContent() {
  const [values, setValues] = useState({ ...EMPTY, message: "" });
  const [invalid, setInvalid] = useState<Record<FieldKey, boolean>>({
    name: false,
    phone: false,
    email: false,
    reason: false,
  });
  const [showError, setShowError] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [turnstileToken, setTurnstileToken] = useState("");
  const [turnstileKey, setTurnstileKey] = useState(0);

  const setField = (key: FieldKey | "message", value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (key !== "message") {
      setInvalid((prev) => ({ ...prev, [key]: false }));
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (submitting) return;
    setSubmitError("");
    const nextInvalid: Record<FieldKey, boolean> = {
      name: !values.name.trim(),
      phone: !values.phone.trim(),
      email: !values.email.trim(),
      reason: !values.reason.trim(),
    };
    const ok = !Object.values(nextInvalid).some(Boolean);
    setInvalid(nextInvalid);
    setShowError(!ok);
    if (!ok) {
      const firstKey = (Object.keys(nextInvalid) as FieldKey[]).find((k) => nextInvalid[k]);
      if (firstKey) {
        document.getElementById(`ct-${firstKey}`)?.focus();
      }
      return;
    }
    const email = values.email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setInvalid((prev) => ({ ...prev, email: true }));
      setShowError(false);
      setSubmitError("Please enter a valid email address.");
      document.getElementById("ct-email")?.focus();
      return;
    }

    if (!turnstileToken) {
      setSubmitError("Please complete the verification check before sending.");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          name: values.name.trim(),
          phone: values.phone.trim(),
          email,
          reason: values.reason,
          message: values.message.trim(),
          pageUrl: window.location.href,
          turnstileToken,
        }),
      });
      const result = (await response.json().catch(() => ({}))) as { success?: boolean | string };
      if (!response.ok || result.success === false || result.success === "false") {
        throw new Error(`Form submission failed with status ${response.status}`);
      }
      window.location.href = "/thank-you";
    } catch {
      setSubmitError("Sorry, your message could not be sent. Please try again or call 507-482-4255.");
      setTurnstileToken("");
      setTurnstileKey((k) => k + 1);
      setSubmitting(false);
    }
  };

  const fieldClass = (key: FieldKey) =>
    invalid[key] ? "field-invalid" : undefined;

  const missingLabels = REQUIRED_FIELDS.filter((k) => invalid[k]).map((k) => FIELD_LABELS[k]);

  return (
    <>
      <section className="page-hero" style={{ backgroundImage: "url('/assets/bar-area.webp')" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0", boxSizing: "border-box", width: "100%" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "14px", maxWidth: "820px" }}>
            <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".18em", textTransform: "uppercase", color: "#f4e22c" }}>Contact Us</div>
            <h1 style={{ fontSize: "clamp(42px,6vw,72px)", fontWeight: "800", color: "#ffffff", marginTop: "4px" }}>Contact Us</h1>
            <p style={{ margin: "0", fontSize: "19px", color: "#e8e8e8", maxWidth: "62ch" }}>
              Questions, reservations, or a hall rental inquiry. Most people write to us about hosting an event, and we are glad to hear from you.
            </p>
          </div>
        </div>
      </section>
      <nav className="breadcrumb-bar" aria-label="Breadcrumb" style={{ background: "#faf6ea" }}>
        <div className="wrap" style={{ display: "flex", flexWrap: "wrap", alignItems: "center" }}>
          <a href="/">Home</a>
          <span className="sep">/</span>
          <span className="current">Contact Us</span>
        </div>
      </nav>
      <section id="contact" style={{ background: "#faf6ea", padding: "56px 0 88px" }}>
        <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0", boxSizing: "border-box" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "48px", alignItems: "stretch" }}>
            <form
              id="contact-form"
              aria-label="Contact form"
              noValidate
              onSubmit={handleSubmit}
              style={{
                flex: "1 1 460px",
                minWidth: "0",
                background: "#ffffff",
                borderRadius: "22px",
                padding: "32px",
                boxShadow: "0 0 0 1px #e4dcc3",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
              }}
            >
              <h2 className="contact-form-title" style={{ fontWeight: "700", color: "#1c1c1c" }}>Send us a message</h2>
              <p style={{ margin: "0", fontSize: "16px", color: "#5a5650" }}>Required fields are marked with an asterisk (<span style={{ color: "#c8102e" }}>*</span>).</p>
              {showError && missingLabels.length > 0 ? (
                <div
                  id="contact-form-error"
                  role="alert"
                  style={{
                    display: "block",
                    background: "#fff1f0",
                    border: "1px solid #c8102e",
                    color: "#1c1c1c",
                    borderRadius: "12px",
                    padding: "14px 16px",
                    fontSize: "16px",
                    lineHeight: "1.45",
                  }}
                >
                  Please fill: {formatMissingFields(missingLabels)}.
                </div>
              ) : null}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,200px),1fr))", gap: "14px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0" }}>
                  <label htmlFor="ct-name" style={{ fontWeight: "700", fontSize: "16px" }}>Your name <span style={{ color: "#c8102e" }} aria-hidden="true">*</span></label>
                  <input
                    id="ct-name"
                    name="name"
                    type="text"
                    required
                    aria-required="true"
                    aria-invalid={invalid.name}
                    className={fieldClass("name")}
                    value={values.name}
                    onChange={(e) => setField("name", e.target.value)}
                    style={{ font: "inherit", minHeight: "48px", padding: "0 14px", borderRadius: "12px", border: "2px solid #cfc7aa", background: "#fff", boxSizing: "border-box", width: "100%" }}
                  />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0" }}>
                  <label htmlFor="ct-phone" style={{ fontWeight: "700", fontSize: "16px" }}>Phone <span style={{ color: "#c8102e" }} aria-hidden="true">*</span></label>
                  <input
                    id="ct-phone"
                    name="phone"
                    type="tel"
                    required
                    aria-required="true"
                    aria-invalid={invalid.phone}
                    className={fieldClass("phone")}
                    value={values.phone}
                    onChange={(e) => setField("phone", e.target.value)}
                    style={{ font: "inherit", minHeight: "48px", padding: "0 14px", borderRadius: "12px", border: "2px solid #cfc7aa", background: "#fff", boxSizing: "border-box", width: "100%" }}
                  />
                </div>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0" }}>
                <label htmlFor="ct-email" style={{ fontWeight: "700", fontSize: "16px" }}>Email <span style={{ color: "#c8102e" }} aria-hidden="true">*</span></label>
                <input
                  id="ct-email"
                  name="email"
                  type="email"
                  required
                  aria-required="true"
                  aria-invalid={invalid.email}
                  className={fieldClass("email")}
                  value={values.email}
                  onChange={(e) => setField("email", e.target.value)}
                  style={{ font: "inherit", minHeight: "48px", padding: "0 14px", borderRadius: "12px", border: "2px solid #cfc7aa", background: "#fff", boxSizing: "border-box", width: "100%" }}
                />
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="ct-reason" style={{ fontWeight: "700", fontSize: "16px" }}>What can we help with? <span style={{ color: "#c8102e" }} aria-hidden="true">*</span></label>
                <select
                  id="ct-reason"
                  name="reason"
                  required
                  aria-required="true"
                  aria-invalid={invalid.reason}
                  className={fieldClass("reason")}
                  value={values.reason}
                  onChange={(e) => setField("reason", e.target.value)}
                  style={{ font: "inherit", minHeight: "48px", padding: "0 12px", borderRadius: "12px", border: "2px solid #cfc7aa", background: "#fff" }}
                >
                  <option value="">Select an option</option>
                  <option value="Renting the hall">Renting the hall</option>
                  <option value="Bingo or meat raffle">Bingo or meat raffle</option>
                  <option value="Menu question">Menu question</option>
                  <option value="Others">Others</option>
                </select>
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                <label htmlFor="ct-msg" style={{ fontWeight: "700", fontSize: "16px" }}>Message</label>
                <textarea
                  id="ct-msg"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={(e) => setField("message", e.target.value)}
                  style={{ font: "inherit", padding: "12px 14px", borderRadius: "12px", border: "2px solid #cfc7aa", background: "#fff", boxSizing: "border-box", width: "100%" }}
                />
              </div>
              <Turnstile key={turnstileKey} onToken={setTurnstileToken} />
              {submitError ? (
                <div role="alert" style={{ background: "#fff1f0", border: "1px solid #c8102e", color: "#1c1c1c", borderRadius: "12px", padding: "14px 16px", fontSize: "16px", lineHeight: "1.45" }}>
                  {submitError}
                </div>
              ) : null}
              <div style={{ display: "flex", justifyContent: "flex-start", width: "100%", marginTop: "4px" }}>
                <button type="submit" className="btn" disabled={submitting} aria-busy={submitting} style={{ background: "#c8102e", color: "#ffffff", border: "0", cursor: submitting ? "wait" : "pointer", opacity: submitting ? 0.7 : 1 }}>
                  {submitting ? "Sending…" : "Send Message"}
                </button>
              </div>
            </form>
            <div style={{ flex: "1 1 340px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
              <aside style={{ flex: "0 0 auto", background: "#ffffff", borderRadius: "22px", padding: "22px 24px", boxShadow: "0 0 0 1px #e4dcc3", display: "flex", flexDirection: "column", gap: "12px" }}>
                <h2 className="contact-details-title" style={{ fontWeight: "700", color: "#1c1c1c" }}>Contact Details</h2>
                <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", paddingBottom: "10px", borderBottom: "1px solid #e4dcc3" }}>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c8102e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "2px" }}><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6 19.8 19.8 0 0 1-3.1-8.7A2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.3 1.8.6 2.6a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.5-1.1a2 2 0 0 1 2.1-.4c.8.3 1.7.5 2.6.6a2 2 0 0 1 1.7 2.1z" /></svg>
                  <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: 0 }}>
                    <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".12em", textTransform: "uppercase", color: "#c8102e" }}>Call</div>
                    <a className="contact-detail-link" href="tel:5074824255" style={{ fontSize: "20px", fontWeight: "800", lineHeight: "1.25" }}>507-482-4255</a>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", paddingBottom: "10px", borderBottom: "1px solid #e4dcc3" }}>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c8102e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "2px" }}><path d="M4 6h16v12H4z" /><path d="m4 7 8 6 8-6" /></svg>
                  <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: 0 }}>
                    <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".12em", textTransform: "uppercase", color: "#c8102e" }}>Email</div>
                    <a className="contact-detail-link" href="mailto:saxonhallpizza@gmail.com" style={{ fontSize: "16px", fontWeight: "800", wordBreak: "break-word", lineHeight: "1.3" }}>saxonhallpizza@gmail.com</a>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", paddingBottom: "10px", borderBottom: "1px solid #e4dcc3" }}>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c8102e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "2px" }}><path d="M12 21s7-5.2 7-11a7 7 0 1 0-14 0c0 5.8 7 11 7 11z" /><circle cx="12" cy="10" r="2.5" /></svg>
                  <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: 0 }}>
                    <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".12em", textTransform: "uppercase", color: "#c8102e" }}>Visit</div>
                    <a className="contact-detail-link" href="https://maps.google.com/?q=702+Main+St,+Brownsville,+MN+55919" target="_blank" rel="noopener" style={{ fontSize: "16px", fontWeight: "700", lineHeight: "1.35" }}>
                      702 Main St.<br />Brownsville, MN 55919
                    </a>
                  </div>
                </div>
                <div style={{ display: "flex", gap: "12px", alignItems: "flex-start" }}>
                  <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#c8102e" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ flex: "none", marginTop: "2px" }}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
                  <div style={{ display: "flex", flexDirection: "column", gap: "2px", minWidth: 0 }}>
                    <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".12em", textTransform: "uppercase", color: "#c8102e" }}>Hours</div>
                    <div style={{ fontSize: "16px", lineHeight: "1.4", color: "#1c1c1c" }}>
                      <strong>Bar:</strong> Mon to Fri - 3PM – 1AM<br />
                      <strong>Pizza:</strong> Tue to Fri - 4PM to 9PM; Sat & Sun - 12PM to 9PM
                    </div>
                  </div>
                </div>
              </aside>
              <div style={{ flex: "1 1 auto", minHeight: "180px", overflow: "hidden", borderRadius: "22px", boxShadow: "0 0 0 1px #e4dcc3", background: "#ffffff", display: "flex", flexDirection: "column" }}>
                <iframe
                  title="Map of Saxon Hall Pizza & Pub at 702 Main St, Brownsville, MN"
                  src="https://www.google.com/maps?q=Saxon+Hall+Pizza+702+Main+St+Brownsville+MN+55919&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: "0", display: "block", width: "100%", height: "100%", flex: "1 1 auto", minHeight: "180px" }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </div>
      </section>
      <section className="cta-banner" style={{ backgroundImage: "url('/assets/bar-area.webp')" }}>
        <div className="cta-banner-inner">
          <h2>Prefer to call?</h2>
          <p>We are happy to help with <a className="content-link content-link--light" href="/hall-rental">hall rental</a>, <a className="content-link content-link--light" href="/events">events</a>, or a menu question.<br />Reach out anytime we are open.</p>
          <div className="cta-banner-actions">
            <a className="btn" href="tel:5074824255" style={{ background: "#f4e22c", color: "#1c1c1c" }}>
              Call 507-482-4255
            </a>
            <a className="btn" href="/menu" style={{ background: "transparent", color: "#ffffff", boxShadow: "inset 0 0 0 2px #ffffff" }}>
              View The Menu
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
