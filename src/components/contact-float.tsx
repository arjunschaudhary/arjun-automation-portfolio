"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail } from "lucide-react";

export function ContactFloat() {
  const pathname = usePathname();
  // The pill is redundant on the contact page itself, where it floated over
  // the form fields and submit button — hide it there and let the form be
  // the way to reach out.
  if (pathname === "/contact") return null;
  return <Link className="contact-float" href="/contact" aria-label="Contact Arjun Choudhary"><Mail size={17} /><span>Contact</span></Link>;
}
