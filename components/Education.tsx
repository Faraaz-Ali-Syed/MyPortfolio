"use client";

import { GraduationCap, Award } from "lucide-react";
import { Section, Reveal } from "./ui/Section";
import { profile } from "@/lib/profile";

export default function Education() {
  return (
    <Section id="education" label="05 / Education" title="Learning & credentials">
      <div className="grid gap-6 md:grid-cols-2">
        <Reveal>
          <div className="glass h-full rounded-2xl p-6">
            <div className="mb-5 flex items-center gap-2 text-accent-cyan">
              <GraduationCap className="h-5 w-5" />
              <h3 className="font-mono text-sm uppercase tracking-wider">
                Education
              </h3>
            </div>
            <ul className="space-y-4">
              {profile.education.map((e) => (
                <li
                  key={e.degree}
                  className="border-b border-white/5 pb-4 last:border-0 last:pb-0"
                >
                  <p className="font-medium text-white">{e.degree}</p>
                  <p className="text-sm text-gray-400">{e.school}</p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>

        <Reveal delay={0.12}>
          <div className="glass h-full rounded-2xl p-6">
            <div className="mb-5 flex items-center gap-2 text-accent-violet">
              <Award className="h-5 w-5" />
              <h3 className="font-mono text-sm uppercase tracking-wider">
                Certificates
              </h3>
            </div>
            <ul className="space-y-4">
              {profile.certificates.map((c) => (
                <li key={c.name}>
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="font-medium text-white">{c.name}</p>
                    <span className="font-mono text-sm text-gray-500">
                      {c.date}
                    </span>
                  </div>
                  <p className="text-sm text-accent-cyan">{c.issuer}</p>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">
                    {c.blurb}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
