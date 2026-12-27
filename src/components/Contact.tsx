"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

const STUDIO_EMAIL = "roov.designs26@gmail.com";
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Field = "name" | "email" | "message";
type Status = { type: "idle" | "sending" | "error" } | { type: "sent"; email: string };

const EMPTY: Record<Field, string> = { name: "", email: "", message: "" };

const FIELDS: { id: Field; label: string; placeholder: string; autoComplete: string }[] = [
  { id: "name", label: "Your name", placeholder: "Full name", autoComplete: "name" },
  { id: "email", label: "Your email", placeholder: "you@example.com", autoComplete: "email" },
  { id: "message", label: "Your project", placeholder: "What are you building, and where?", autoComplete: "off" },
];

const PROBLEMS: Record<Field, string> = {
  name: "Enter your name.",
  email: "Enter a full email address, like you@example.com.",
  message: "Tell us a little about your project.",
};

const isFilled = (id: Field, value: string) => (id === "email" ? EMAIL.test(value.trim()) : value.trim() !== "");

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [values, setValues] = useState(EMPTY);
  const [problems, setProblems] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>({ type: "idle" });

  const change = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const id = e.target.name as Field;
    const { value } = e.target;
    setValues((v) => ({ ...v, [id]: value }));
    if (isFilled(id, value)) setProblems((p) => ({ ...p, [id]: undefined }));
    if (status.type !== "sending") setStatus({ type: "idle" });
  };

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (status.type === "sending") return;

    const missing = FIELDS.filter(({ id }) => !isFilled(id, values[id]));
    setProblems(Object.fromEntries(missing.map(({ id }) => [id, PROBLEMS[id]])));
    if (missing.length) {
      (e.currentTarget.elements.namedItem(missing[0].id) as HTMLElement).focus();
      return;
    }

    setStatus({ type: "sending" });
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!response.ok) throw new Error();
      setStatus({ type: "sent", email: values.email.trim() });
      setValues(EMPTY);
    } catch {
      setStatus({ type: "error" });
    }
  };

  // Each field's line is ruled across the page as you arrive.
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();
    mm.add(
      "(prefers-reduced-motion: no-preference)",
      () => {
        gsap.utils.toArray<HTMLElement>("[data-rule]").forEach((rule) => {
          gsap.fromTo(
            rule,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: { trigger: rule.parentElement, start: "top 98%", end: "top 68%", scrub: true },
            }
          );
        });
      },
      sectionRef
    );
    return () => mm.revert();
  }, []);

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative z-10 grid w-full gap-x-16 gap-y-14 bg-page px-6 py-24 md:px-12 lg:min-h-svh lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:py-28"
    >
      <div className="flex flex-col justify-between gap-10">
        <h2
          data-rise
          className="max-w-[7em] text-balance font-display text-[clamp(3rem,6vw,6.25rem)] font-medium leading-[0.98] tracking-[-0.048em] text-ink"
        >
          Tell us about your home.
        </h2>
        <address className="flex flex-col items-start gap-1.5 text-base not-italic leading-relaxed text-ink-soft max-lg:hidden md:text-[17px]">
          <StudioDetails />
        </address>
      </div>

      <form onSubmit={submit} noValidate className="flex flex-col gap-9 lg:pt-3">
        {FIELDS.map(({ id, label, placeholder, autoComplete }) => {
          const problem = problems[id];
          const props = {
            id: `contact-${id}`,
            name: id,
            value: values[id],
            onChange: change,
            placeholder,
            autoComplete,
            required: true,
            "aria-invalid": problem ? true : undefined,
            "aria-describedby": problem ? `contact-${id}-problem` : undefined,
            className:
              "block w-full resize-none bg-transparent pb-4 pt-2 font-display text-[clamp(1.375rem,2vw,1.875rem)] leading-snug tracking-[-0.02em] text-ink outline-none placeholder:text-faint",
          };
          return (
            <div key={id}>
              <label htmlFor={props.id} className="font-display text-base font-medium text-ink">
                {label}
              </label>
              <div className="field" data-filled={isFilled(id, values[id]) || undefined} data-problem={problem ? true : undefined}>
                {id === "message" ? (
                  <textarea {...props} rows={2} data-lenis-prevent className={`${props.className} field-sizing-content max-h-64 min-h-24`} />
                ) : (
                  <input {...props} type={id === "email" ? "email" : "text"} />
                )}
                <span aria-hidden data-rule className="absolute inset-x-0 bottom-0 h-px origin-left bg-line-strong" />
                <span aria-hidden className="field-light" />
              </div>
              {problem && (
                <p id={`contact-${id}-problem`} className="mt-3 text-[15px] text-problem">
                  {problem}
                </p>
              )}
            </div>
          );
        })}

        <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7">
          <button type="submit" aria-disabled={status.type === "sending"} className="cta shrink-0 px-8 py-4 text-base aria-disabled:opacity-60">
            {status.type === "sending" ? "Sending" : "Send message"}
          </button>
          <p role="status" className="text-pretty text-[15px] leading-relaxed text-ink-soft">
            {status.type === "sent" ? (
              <>Message sent. We’ll reply to {status.email}.</>
            ) : status.type === "error" ? (
              <span className="text-problem">
                Your message didn’t send. Try again, or email{" "}
                <a href={`mailto:${STUDIO_EMAIL}`} className="underline underline-offset-4">
                  {STUDIO_EMAIL}
                </a>
                .
              </span>
            ) : (
              <>We usually reply within one to two working days.</>
            )}
          </p>
        </div>
      </form>

      <address className="flex flex-col items-start gap-1.5 text-base not-italic leading-relaxed text-ink-soft lg:hidden">
        <StudioDetails />
      </address>
    </section>
  );
}

function StudioDetails() {
  return (
    <>
      <a
        href={`mailto:${STUDIO_EMAIL}`}
        className="lit-link font-display font-medium text-accent"
      >
        {STUDIO_EMAIL}
      </a>
      <span>Angamaly, Ernakulam, Kerala</span>
      <span>Monday to Friday, 10 am to 6 pm IST</span>
    </>
  );
}
