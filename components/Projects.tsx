"use client";

import { Section, Reveal } from "./ui/Section";
import Tilt from "./ui/Tilt";
import { profile } from "@/lib/profile";

export default function Projects() {
  return (
    <Section id="projects" label="04 / Projects" title="Things I've built">
      <div className="grid gap-6 lg:grid-cols-3">
        {profile.projects.map((p, i) => (
          <Reveal key={p.name} delay={i * 0.1} className="h-full">
            <Tilt className="glass group relative flex h-full flex-col overflow-hidden rounded-2xl p-6">
              {/* Hover glow */}
              <div className="pointer-events-none absolute -inset-px -z-10 rounded-2xl bg-gradient-to-br from-accent-cyan/0 via-accent-cyan/0 to-accent-violet/0 opacity-0 transition-opacity duration-500 group-hover:from-accent-cyan/10 group-hover:to-accent-violet/10 group-hover:opacity-100" />

              {/* Holographic sheen that follows the tilt */}
              <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_0%,rgba(34,211,238,0.12),transparent_60%)] opacity-0 transition-opacity duration-500 group-hover:opacity-100" />

              <div className="flex items-center justify-between">
                <span className="rounded-md bg-accent-violet/15 px-2 py-1 font-mono text-xs text-accent-violet">
                  {p.domain}
                </span>
                <span className="font-mono text-xs text-gray-500">
                  {p.period}
                </span>
              </div>

              <h3 className="mt-4 text-xl font-semibold text-white">
                {p.name}
              </h3>
              <p className="mt-1 text-sm text-accent-cyan">
                {p.role} · {p.org}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">
                {p.blurb}
              </p>

              <ul className="mt-4 space-y-2">
                {p.achievements.map((a) => (
                  <li key={a} className="flex gap-2 text-sm text-gray-300">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-cyan" />
                    <span>{a}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto flex flex-wrap gap-2 pt-5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-gray-400"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </Tilt>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
