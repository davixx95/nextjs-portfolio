"use client";

import React from "react";
import { PROFILE } from "@/lib/profile";

export function Footer() {
  const currentYear = new Date().getFullYear();

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();

    const url = new URL(window.location.href);
    url.hash = href;
    window.history.pushState({}, "", url);

    window.scrollTo({
      behavior: "smooth",
      top: 0,
    });
  };

  return (
    <footer className="w-full border-t border-border bg-background py-8 transition-colors">
      <div className="max-w-6xl mx-auto px-4 text-center space-y-2">
        <p className="text-xs font-mono text-text-muted">
          © {currentYear} Davide Fedele. Engineered with Next.js 15 & Tailwind
          CSS.
        </p>
        <div className="flex items-center justify-center gap-4 text-xs font-mono text-text-muted">
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            GitHub
          </a>
          <span>•</span>
          <a
            href={PROFILE.links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-primary transition-colors"
          >
            LinkedIn
          </a>
          <span>•</span>
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="hover:text-primary transition-colors cursor-pointer"
          >
            Back to Top ↑
          </a>
        </div>
        <p className="text-[10px] font-mono text-text-muted/70">
          3D model:{" "}
          <a
            href="https://sketchfab.com/3d-models/vintage-terminal-847c174b86e24d868d25217ca2297886"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-primary transition-colors"
          >
            &ldquo;Vintage Terminal&rdquo; by NoMoreFeelings
          </a>{" "}
          via Sketchfab (CC BY)
        </p>
      </div>
    </footer>
  );
}
