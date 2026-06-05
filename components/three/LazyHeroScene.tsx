"use client";

import dynamic from "next/dynamic";

// 3D is heavy and client-only — load it lazily with SSR disabled so it never
// blocks first paint or breaks the server render.
const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

export default function LazyHeroScene() {
  return <HeroScene />;
}
