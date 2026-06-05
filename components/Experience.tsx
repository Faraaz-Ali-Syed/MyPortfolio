"use client";

import { Section, Reveal } from "./ui/Section";
import { profile } from "@/lib/profile";

export default function Experience() {
  return (
    <Section id="experience" label="03 / Experience" title="Where I've worked">
      <div className="relative">
        {/* Vertical timeline line */}
        <div className="absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b from-accent-cyan/60 via-accent-violet/40 to-transparent md:left-2" />

        <div className="space-y-10">
          {profile.experience.map((exp, i) => (
            <Reveal key={exp.role + exp.company} delay={i * 0.1}>
              <div className="relative pl-10 md:pl-12">
                {/* Node */}
                <span className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center">
                  <span className="h-4 w-4 rounded-full border-2 border-accent-cyan bg-base-900" />
                  <span className="absolute h-4 w-4 animate-ping rounded-full bg-accent-cyan/40" />
                </span>

                <div className="glass glass-hover rounded-2xl p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-xl font-semibold text-white">
                      {exp.role}{" "}
                      <span className="text-accent-cyan">@ {exp.company}</span>
                    </h3>
                    <span className="font-mono text-sm text-gray-400">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-gray-500">{exp.location}</p>
                  <ul className="mt-4 space-y-2">
                    {exp.points.map((p) => (
                      <li
                        key={p}
                        className="flex gap-3 text-gray-300"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent-violet" />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
