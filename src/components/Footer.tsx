import { profile } from "@/data/resume";

export default function Footer() {
  return (
    <footer className="border-t border-line px-6 py-8 sm:px-10">
      <div className="mx-auto flex max-w-6xl items-center justify-center font-mono text-[11px] uppercase tracking-[0.2em] text-muted">
        <span>© {new Date().getFullYear()} {profile.name}</span>
      </div>
    </footer>
  );
}
