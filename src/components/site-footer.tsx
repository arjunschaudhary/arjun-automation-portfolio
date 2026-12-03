import Link from "next/link";
import { Mail } from "lucide-react";
import { site } from "@/data/portfolio";

export function SiteFooter() {
  return (
    <footer className="site-footer"><div className="shell footer-wrap">
      <div><strong>Arjun Choudhary</strong><p>AI automation built around real operational decisions.</p></div>
      <div className="footer-links"><Link href="/projects">Projects</Link><a href={site.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a href={site.github} target="_blank" rel="noreferrer">GitHub</a><a href="https://mail.google.com/mail/?view=cm&fs=1&to=arjunschoudhary.work@gmail.com" target="_blank" rel="noreferrer" aria-label="Email via Gmail"><Mail size={14} /> Gmail</a></div>
    </div></footer>
  );
}
