import { profile } from "@/lib/profile";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 text-sm text-gray-500 sm:flex-row">
        <p>© {profile.name}</p>
        <p className="font-mono text-xs">Crafted with attention to detail.</p>
      </div>
    </footer>
  );
}
