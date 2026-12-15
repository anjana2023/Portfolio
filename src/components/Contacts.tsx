"use client";

import { useState } from "react";
import type { IconType } from "react-icons";
import { FaLinkedinIn } from "react-icons/fa6";
import { SiGithub } from "react-icons/si";
import { TbMail, TbMapPin, TbPhone } from "react-icons/tb";
import { profile } from "@/content/portfolio";
import { Section } from "./Heading";

const field = "w-full rounded-lg border border-white/15 bg-black/30 px-4 py-3 text-sm placeholder:text-white/35 focus:border-brand focus:outline-none";

export function Contact() {
  const [sent, setSent] = useState(false);

  const cards: { label: string; value: string; href: string; Icon: IconType; external?: boolean }[] = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: TbMail },
    { label: "Phone", value: profile.phone, href: `tel:${profile.phone.replace(/\s/g, "")}`, Icon: TbPhone },
    { label: "LinkedIn", value: "Connect with me", href: profile.linkedin, Icon: FaLinkedinIn, external: true },
    { label: "GitHub", value: "See my code", href: profile.github, Icon: SiGithub, external: true },
  ].filter((c) => c.value && c.href && !c.href.endsWith(":"));

  // No server needed: the form opens the visitor's own email app with the message filled in.
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const subject = `Portfolio message from ${f.get("name")}`;
    const body = `${f.get("message")}\n\n${f.get("name")}\n${f.get("email")}`;
    window.location.href = `mailto:${profile.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <Section id="contact" eyebrow="Get in touch" title="Contact">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="max-w-md text-lg font-light leading-snug text-white/80">
            Hiring for a frontend or MERN stack role, or have a project in mind? I would love to hear from you.
          </p>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            {cards.map(({ label, value, href, Icon, external }) => (
              <li key={label}>
                <a href={href} {...(external && { target: "_blank", rel: "noreferrer" })} className="group flex items-center gap-4 rounded-xl border border-white/10 bg-panel p-4 transition hover:-translate-y-1 hover:border-brand">
                  <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-brand/20 text-xl text-brand transition group-hover:bg-brand group-hover:text-white"><Icon aria-hidden /></span>
                  <span className="min-w-0">
                    <span className="block text-[10px] uppercase tracking-[0.25em] text-white/45">{label}</span>
                    <span className="block truncate text-sm font-semibold">{value}</span>
                  </span>
                </a>
              </li>
            ))}
            <li className="flex items-center gap-4 rounded-xl border border-white/10 bg-panel p-4">
              <span className="grid size-11 shrink-0 place-items-center rounded-lg bg-brand/20 text-xl text-brand"><TbMapPin aria-hidden /></span>
              <span>
                <span className="block text-[10px] uppercase tracking-[0.25em] text-white/45">Based in</span>
                <span className="block text-sm font-semibold">{profile.location}</span>
              </span>
            </li>
          </ul>
        </div>

        <form onSubmit={submit} className="space-y-4 rounded-xl border border-white/10 bg-panel p-6 md:p-8">
          <h3 className="font-display text-3xl">Send a message</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-xs text-white/60">Your name<input name="name" required autoComplete="name" placeholder="Jane Smith" className={`${field} mt-1.5`} /></label>
            <label className="block text-xs text-white/60">Your email<input name="email" type="email" required autoComplete="email" placeholder="jane@company.com" className={`${field} mt-1.5`} /></label>
          </div>
          <label className="block text-xs text-white/60">Message<textarea name="message" required rows={6} placeholder="Tell me about the role or project..." className={`${field} mt-1.5 resize-y`} /></label>
          <button type="submit" className="cursor-pointer rounded bg-brand px-8 py-3 text-sm font-bold hover:bg-brand/80">Send message ↗</button>
          <p role="status" className="min-h-5 text-xs text-white/55">
            {sent ? "Your email app should open with the message ready to send. If nothing opens, email me directly." : "This opens your email app with the message filled in."}
          </p>
        </form>
      </div>
    </Section>
  );
}