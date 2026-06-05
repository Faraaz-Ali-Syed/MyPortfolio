"use client";

import { Section, Reveal } from "./ui/Section";
import { profile } from "@/lib/profile";

export default function Skills() {
  return (
    <Section id="skills" label="02 / Skills" title="Tech I work with">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {profile.skillGroups.map((group, i) => (
          <Reveal key={group.category} delay={i * 0.08}>
            <div className="glass glass-hover h-full rounded-2xl p-6">
              <h3 className="mb-4 font-mono text-sm uppercase tracking-wider text-accent-cyan">
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
