"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/lib/data";

type Mail = { subject: string; body: string };

export default function Contact() {
  const [status, setStatus] = useState("");
  const [invalid, setInvalid] = useState<string | null>(null);
  const [mail, setMail] = useState<Mail | null>(null);
  const [copied, setCopied] = useState(false);

  const submit = (e: FormEvent<HTMLFormElement>) => {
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
      setStatus(bad[2]);
      (form.elements.namedItem(bad[0]) as HTMLElement | null)?.focus();
      return;
    }
    const m = { subject: v("subject"), body: `${v("message")}\n\nFrom: ${v("name")} (${v("email")})` };
    setMail(m);
    setStatus(`Opening your email app. If nothing opens, copy the message and send it to ${profile.email}.`);
    location.href = `mailto:${profile.email}?subject=${encodeURIComponent(m.subject)}&body=${encodeURIComponent(m.body)}`;
  };

  const copy = async () => {
    if (!mail) return;
    try {
      await navigator.clipboard.writeText(`To: ${profile.email}\nSubject: ${mail.subject}\n\n${mail.body}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setStatus(`Copy failed. Email ${profile.email} directly.`);
    }
  };

  return (
    <section id="contact">
      <div className="contact">
        <h2>Let’s work together</h2>
        <p>I am available for international remote roles, contracts and relocation. Send me a message and I will reply by email.</p>
        <form id="cform" noValidate onSubmit={submit}>
          <div className="row">
            <label>Name<input name="name" autoComplete="name" required aria-invalid={invalid === "name" || undefined} /></label>
            <label>Email<input name="email" type="email" autoComplete="email" required aria-invalid={invalid === "email" || undefined} /></label>
          </div>
          <label>Subject<input name="subject" required aria-invalid={invalid === "subject" || undefined} /></label>
          <label>Message<textarea name="message" rows={5} required aria-invalid={invalid === "message" || undefined} /></label>
          <div className="fa">
            <button className="btn primary" type="submit">Send message</button>
            {mail && <button className="btn" type="button" onClick={copy}>{copied ? "Copied" : "Copy message"}</button>}
            <span id="cstat" role="status" aria-live="polite">{status}</span>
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
    </section>
  );
}
