"use client";

import {
  Mail,
  Linkedin,
  Phone,
  MapPin,
  FileText,
  MessagesSquare,
} from "lucide-react";
import { Reveal } from "./ui/Section";
import { profile } from "@/lib/profile";

export default function Contact() {
  return (
    <section id="contact" className="relative mx-auto max-w-4xl px-6 py-28">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_rgba(168,85,247,0.08),transparent_65%)]" />
      <Reveal>
        <div className="text-center">
          <span className="section-label justify-center">
            <span className="h-px w-8 bg-accent-cyan" />
            06 / Contact
          </span>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Let&apos;s build something together
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-gray-400">
            I&apos;m open to full-stack and cloud engineering opportunities.
            Reach out and let&apos;s talk.
          </p>
        </div>
      </Reveal>

      <Reveal delay={0.12}>
        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <a
            href={profile.links.email}
            className="glass glass-hover flex items-center gap-4 rounded-2xl p-5"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-cyan/15 text-accent-cyan">
              <Mail className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-gray-500">Email</p>
              <p className="font-medium text-white">{profile.email}</p>
            </div>
          </a>

          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="glass glass-hover flex items-center gap-4 rounded-2xl p-5"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-blue/15 text-accent-blue">
              <Linkedin className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-gray-500">LinkedIn</p>
              <p className="font-medium text-white">syed-faraaz-ali</p>
            </div>
          </a>

          <a
            href={`tel:${profile.phone.replace(/\s/g, "")}`}
            className="glass glass-hover flex items-center gap-4 rounded-2xl p-5"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent-violet/15 text-accent-violet">
              <Phone className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-gray-500">Phone</p>
              <p className="font-medium text-white">{profile.phone}</p>
            </div>
          </a>

          <a
            href={profile.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="glass glass-hover flex items-center gap-4 rounded-2xl p-5"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10 text-white">
              <FileText className="h-5 w-5" />
            </span>
            <div>
              <p className="text-sm text-gray-500">Resume</p>
              <p className="font-medium text-white">View PDF</p>
            </div>
          </a>
        </div>
      </Reveal>

      <Reveal delay={0.2}>
        <button
          onClick={() => document.dispatchEvent(new CustomEvent("open-chat"))}
          className="mx-auto mt-8 flex items-center gap-2 rounded-full border border-accent-cyan/30 bg-accent-cyan/10 px-6 py-3 font-medium text-accent-cyan transition-colors hover:bg-accent-cyan/20"
        >
          <MessagesSquare className="h-4 w-4" />
          Open the quick chat box
        </button>

        <div className="mt-8 flex items-center justify-center gap-2 text-sm text-gray-500">
          <MapPin className="h-4 w-4" />
          {profile.location}
        </div>
      </Reveal>
    </section>
  );
}
