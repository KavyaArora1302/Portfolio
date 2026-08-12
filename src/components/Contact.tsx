import { Briefcase, Code2, GitBranch, Mail, Phone } from "lucide-react";
import { profile } from "@/data/resume";
import Divider from "./ui/Divider";
import Reveal from "./ui/Reveal";
import SectionLabel from "./ui/SectionLabel";
import MagneticButton from "./ui/MagneticButton";

const SOCIALS = [
  { label: "LinkedIn", href: profile.links.linkedin, icon: Briefcase },
  { label: "GitHub", href: profile.links.github, icon: GitBranch },
  { label: "LeetCode", href: profile.links.leetcode, icon: Code2 },
];

export default function Contact() {
  return (
    <section id="contact" className="mx-auto max-w-4xl px-6 py-28 text-center sm:px-10">
      <Reveal>
        <SectionLabel>Contact</SectionLabel>
        <h2 className="mt-6 font-serif text-4xl leading-tight text-ink-deep sm:text-6xl">
          Let&rsquo;s build something worth shipping.
        </h2>
        <p className="mx-auto mt-6 max-w-md font-sans text-muted">
          Open to new opportunities and interesting problems. The fastest way
          to reach me is email.
        </p>
      </Reveal>

      <Reveal delay={0.15}>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton href={`mailto:${profile.email}`} variant="solid">
            <Mail size={14} /> {profile.email}
          </MagneticButton>
          <MagneticButton href={`tel:${profile.phone}`} variant="outline">
            <Phone size={14} /> {profile.phone}
          </MagneticButton>
        </div>
      </Reveal>

      <Reveal delay={0.25}>
        <Divider className="my-12" />
        <div className="flex items-center justify-center gap-8">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-ink/70 transition-colors hover:text-ink"
            >
              <social.icon size={16} className="text-gold" />
              {social.label}
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
