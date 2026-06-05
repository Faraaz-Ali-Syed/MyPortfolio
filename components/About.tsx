"use client";

import { Section, Reveal } from "./ui/Section";
import { profile } from "@/lib/profile";

export default function About() {
  return (
    <Section id="about" label="01 / About" title="Who I am">
      <div className="grid gap-10 md:grid-cols-5">
        <Reveal className="md:col-span-3">
          <p className="text-lg leading-relaxed text-gray-300">
            {profile.summary}
          </p>
          <p className="mt-6 leading-relaxed text-gray-400">
            I enjoy owning features end to end — from requirement gathering and
            API design to frontend integration, database performance, and
            shipping through CI/CD. I&apos;ve worked across healthcare, sales,
            and enterprise domains, including a contract engagement with
            Microsoft.
          </p>
        </Reveal>

        <Reveal delay={0.15} className="md:col-span-2">
          <div className="grid gap-4">
            {profile.stats.map((s) => (
              <div
                key={s.label}
                className="glass glass-hover rounded-2xl p-5"
              >
                <div className="text-gradient text-2xl font-bold">
                  {s.value}
                </div>
                <div className="mt-1 text-sm text-gray-400">{s.label}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
