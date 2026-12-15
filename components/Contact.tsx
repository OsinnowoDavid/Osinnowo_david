"use client";

import { useEffect, useState, type FormEvent } from "react";
import { profile } from "@/lib/data";

type Toast = {
  type: "error" | "info" | "success";
  message: string;
};

export default function Contact() {
  const [toast, setToast] = useState<Toast | null>(null);
  const [invalid, setInvalid] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!toast || toast.type === "info") return;
    const timeout = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(timeout);
  }, [toast]);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const v = (k: string) => String(data.get(k) ?? "").trim();
    const checks: [string, boolean, string][] = [
      ["name", !v("name"), "Enter your name."],
      ["email", !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v("email")), "Enter a valid email address."],
      ["subject", !v("subject"), "Add a subject."],
      ["message", !v("message"), "Write a message."],
    ];
    const bad = checks.find((c) => c[1]);
    setInvalid(bad ? bad[0] : null);
    if (bad) {
      setToast({ type: "error", message: bad[2] });
      (form.elements.namedItem(bad[0]) as HTMLElement | null)?.focus();
      return;
    }

    setIsSubmitting(true);
    setToast({ type: "info", message: "Sending your message..." });
    try {
      data.append("access_key", "7ad8c6a0-c13e-455a-a144-8f3e70e157cf");
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      const result: { success?: boolean } = await response.json();

      if (!response.ok || result.success !== true) {
        setToast({ type: "error", message: `Could not send your message. Please try again or email ${profile.email} directly.` });
        return;
      }

      form.reset();
      setInvalid(null);
      setToast({ type: "success", message: "Thanks! Your message has been sent." });
    } catch {
      setToast({ type: "error", message: `Could not send your message. Please try again or email ${profile.email} directly.` });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact">
      <div className="contact">
        <h2>Let’s work together</h2>
        <p>I am available for international remote roles, contracts and relocation. Send me a message and I will reply by email.</p>
        <form id="cform" noValidate onSubmit={submit} aria-busy={isSubmitting}>
          <div className="row">
            <label>Name<input name="name" autoComplete="name" required aria-invalid={invalid === "name" || undefined} /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required aria-invalid={invalid === "email" || undefined} /></label>
          </div>
          <label>Subject<input name="subject" required aria-invalid={invalid === "subject" || undefined} /></label>
          <label>Message<textarea name="message" rows={5} required aria-invalid={invalid === "message" || undefined} /></label>
          <div className="fa">
            <button className="btn primary" type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Sending..." : "Send message"}
            </button>
          </div>
        </form>
        <div className="btns">
          <button className="btn primary" type="button" onClick={() => navigator.clipboard?.writeText(profile.email)}>Copy email</button>
          <a className="btn" href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a className="btn" href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
          <a className="btn" href={profile.youtube} target="_blank" rel="noopener noreferrer">YouTube</a>
          <a className="btn" href={`tel:+234${profile.phone.slice(1)}`}>Call {profile.phone}</a>
        </div>
      </div>
      {toast && (
        <div
          className={`contact-toast ${toast.type}`}
          role={toast.type === "error" ? "alert" : "status"}
          aria-live={toast.type === "error" ? "assertive" : "polite"}
        >
          {toast.message}
        </div>
      )}
    </section>
  );
}
