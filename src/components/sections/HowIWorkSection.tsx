import React from "react";
import { HowIWork } from "@/types";
import { Card } from "@/components/ui/Card";
import { ArrowRight, ExternalLink, ShieldCheck } from "lucide-react";
import { PROFILE } from "@/lib/profile";

interface HowIWorkSectionProps {
  howIWork: HowIWork;
}

export function HowIWorkSection({ howIWork }: HowIWorkSectionProps) {
  return (
    <section id="how-i-work" className="py-20 bg-surface/20 border-y border-border/40">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Section Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-primary uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>HOW I WORK</span>
          </div>
          <h2 className="text-3xl font-bold font-sans text-text-main">
            AI-assisted, human-verified
          </h2>
          <p className="text-sm text-text-muted max-w-2xl leading-relaxed">
            {howIWork.intro}
          </p>
        </div>

        {/* Principles */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {howIWork.principles.map((principle, i) => (
            <Card key={principle.title} hoverable className="space-y-3">
              <div className="text-xs font-mono text-primary">
                {String(i + 1).padStart(2, "0")}
              </div>
              <h3 className="text-lg font-bold font-sans text-text-main">
                {principle.title}
              </h3>
              <p className="text-sm text-text-muted leading-relaxed">
                {principle.body}
              </p>
            </Card>
          ))}
        </div>

        {/* The loop */}
        <div className="space-y-3">
          <div className="text-xs font-mono uppercase tracking-wider text-text-muted">
            Every change, same loop
          </div>
          <ol className="flex flex-wrap items-center gap-2 text-xs font-mono">
            {howIWork.loop.map((step, i) => (
              <li key={step} className="flex items-center gap-2">
                <span className="px-3 py-1.5 rounded-md border border-border bg-surface text-text-main">
                  {step}
                </span>
                {i < howIWork.loop.length - 1 && (
                  <ArrowRight aria-hidden className="w-3.5 h-3.5 text-primary" />
                )}
              </li>
            ))}
          </ol>
          <a
            href={`${PROFILE.links.repo}/actions`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-mono text-primary hover:underline"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>See it on this site: lint, type check, tests and build in CI</span>
          </a>
        </div>
      </div>
    </section>
  );
}
