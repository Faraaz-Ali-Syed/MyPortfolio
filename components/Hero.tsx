"use client";

import { motion } from "framer-motion";
import { ArrowDown, FileText, Linkedin, Mail, MessagesSquare } from "lucide-react";
import { profile } from "@/lib/profile";
import LazyHeroScene from "./three/LazyHeroScene";
import Typewriter from "./ui/Typewriter";

const ROLES = [
  "Full Stack Software Development Engineer",
  ".NET & Cloud Developer",
  "Angular · React · Azure",
  "API Design & DevOps Specialist",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center justify-center overflow-hidden"
    >
      {/* 3D animated background */}
      <div className="absolute inset-0 -z-10">
        <LazyHeroScene />
      </div>

      {/* Radial glow + grid overlay */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,_rgba(34,211,238,0.08),transparent_60%)]" />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-pattern bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_75%)]" />

      <div className="mx-auto max-w-4xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-gray-300 backdrop-blur"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-cyan opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-cyan" />
          </span>
          Available for opportunities · {profile.location}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="text-5xl font-bold tracking-tight sm:text-7xl"
        >
          <span className="text-gradient animate-gradient-x">
            {profile.name}
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mx-auto mt-5 flex min-h-[2rem] max-w-2xl items-center justify-center font-mono text-lg text-accent-cyan sm:text-xl"
        >
          <span className="text-gray-500">&gt;&nbsp;</span>
          <Typewriter phrases={ROLES} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mx-auto mt-3 max-w-xl text-base text-gray-400"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3"
        >
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-accent-cyan to-accent-violet px-6 py-3 font-medium text-base-900 transition-transform hover:scale-105"
          >
            <Mail className="h-4 w-4" />
            Get in touch
          </a>
          <a
            href={profile.links.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-medium text-gray-200 backdrop-blur transition-colors hover:border-accent-cyan/50 hover:text-accent-cyan"
          >
            <FileText className="h-4 w-4" />
            Resume
          </a>
          <a
            href={profile.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-3 text-gray-200 backdrop-blur transition-colors hover:border-accent-cyan/50 hover:text-accent-cyan"
          >
            <Linkedin className="h-4 w-4" />
          </a>
        </motion.div>

        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          onClick={() => document.dispatchEvent(new CustomEvent("open-chat"))}
          className="mx-auto mt-6 inline-flex items-center gap-2 text-sm text-accent-cyan/90 transition-colors hover:text-accent-cyan"
        >
          <MessagesSquare className="h-4 w-4" />
          Have a quick question? Open the chat box
        </motion.button>

      </div>

      <motion.a
        href="#about"
        aria-label="Scroll to about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500"
      >
        <ArrowDown className="h-6 w-6 animate-bounce" />
      </motion.a>
    </section>
  );
}
