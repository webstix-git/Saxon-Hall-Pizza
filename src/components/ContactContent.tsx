"use client";

import { FormEvent, useState } from "react";

type FieldKey = "name" | "phone" | "email" | "reason";

const EMPTY: Record<FieldKey, string> = {
  name: "",
  phone: "",
  email: "",
  reason: "",
};

export default function ContactContent() {
  const [values, setValues] = useState({ ...EMPTY, message: "" });
  const [invalid, setInvalid] = useState<Record<FieldKey, boolean>>({
    name: false,
    phone: false,
    email: false,
    reason: false,
  });
  const [showError, setShowError] = useState(false);

  const setField = (key: FieldKey | "message", value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (key !== "message") {
      setInvalid((prev) => ({ ...prev, [key]: false }));
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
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
    window.location.href = "/thank-you";
  };

  const fieldClass = (key: FieldKey) =>
    invalid[key] ? "field-invalid" : undefined;

  return (
    <>
      <section className="page-hero" style={{ backgroundImage: "url('/assets/bar-area.jpg')" }}>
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
              <h3 style={{ fontSize: "36px", fontWeight: "700", color: "#1c1c1c" }}>Send us a message</h3>
              <p style={{ margin: "0", fontSize: "16px", color: "#5a5650" }}>Required fields are marked with an asterisk (*).</p>
              {showError ? (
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
                  Please complete the required fields so we can get back to you: Name, Phone number, Email, and What can we help with?. The message field is optional.
                </div>
              ) : null}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(min(100%,200px),1fr))", gap: "14px" }}>
                <div style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0" }}>
                  <label htmlFor="ct-name" style={{ fontWeight: "700", fontSize: "16px" }}>Your name *</label>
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
                  <label htmlFor="ct-phone" style={{ fontWeight: "700", fontSize: "16px" }}>Phone *</label>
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
                <label htmlFor="ct-email" style={{ fontWeight: "700", fontSize: "16px" }}>Email *</label>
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
                <label htmlFor="ct-reason" style={{ fontWeight: "700", fontSize: "16px" }}>What can we help with? *</label>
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
              <div style={{ display: "flex", justifyContent: "center", width: "100%", marginTop: "4px" }}>
                <button type="submit" className="btn" style={{ background: "#c8102e", color: "#ffffff", border: "0", cursor: "pointer" }}>
                  Send Message
                </button>
              </div>
            </form>
            <div style={{ flex: "1 1 340px", minWidth: "0", display: "flex", flexDirection: "column", gap: "16px" }}>
              <aside style={{ flex: "0 0 auto", background: "#ffffff", borderRadius: "22px", padding: "22px 24px", boxShadow: "0 0 0 1px #e4dcc3", display: "flex", flexDirection: "column", gap: "12px" }}>
                <div style={{ fontFamily: "'Barlow Condensed','Arial Narrow',sans-serif", fontSize: "24px", fontWeight: "700", textTransform: "uppercase", letterSpacing: ".02em", color: "#1c1c1c" }}>Contact Details</div>
                <div style={{ display: "flex", flexDirection: "column", gap: "2px", paddingBottom: "10px", borderBottom: "1px solid #e4dcc3" }}>
                  <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".12em", textTransform: "uppercase", color: "#c8102e" }}>Call</div>
                  <a className="contact-detail-link" href="tel:5074824255" style={{ fontSize: "20px", fontWeight: "800", lineHeight: "1.25" }}>507-482-4255</a>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "2px", paddingBottom: "10px", borderBottom: "1px solid #e4dcc3" }}>
                  <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".12em", textTransform: "uppercase", color: "#c8102e" }}>Email</div>
                  <a className="contact-detail-link" href="mailto:saxon_hall@hotmail.com" style={{ fontSize: "16px", fontWeight: "800", wordBreak: "break-word", lineHeight: "1.3" }}>saxon_hall@hotmail.com</a>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "2px", paddingBottom: "10px", borderBottom: "1px solid #e4dcc3" }}>
                  <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".12em", textTransform: "uppercase", color: "#c8102e" }}>Visit</div>
                  <a className="contact-detail-link" href="https://maps.google.com/?q=702+Main+St,+Brownsville,+MN+55919" target="_blank" rel="noopener" style={{ fontSize: "16px", fontWeight: "700", lineHeight: "1.35" }}>
                    702 Main St.<br />Brownsville, MN 55919
                  </a>
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                  <div style={{ fontSize: "16px", fontWeight: "800", letterSpacing: ".12em", textTransform: "uppercase", color: "#c8102e" }}>Hours</div>
                  <div style={{ fontSize: "16px", lineHeight: "1.4", color: "#1c1c1c" }}>
                    <strong>Bar:</strong> Tue 4 to 10pm; Wed to Fri 3 to 1am; Sat & Sun 11 to 1am (Mon closed).<br />
                    <strong>Pizza:</strong> Tue to Fri 4 to 9pm; Sat & Sun 12 to 9pm.
                  </div>
                </div>
              </aside>
              <div style={{ flex: "1 1 auto", minHeight: "180px", overflow: "hidden", borderRadius: "22px", boxShadow: "0 0 0 1px #e4dcc3", background: "#ffffff", display: "flex", flexDirection: "column" }}>
                <iframe
                  title="Map of Saxon Hall Pizza at 702 Main St, Brownsville, MN"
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
    </>
  );
}
