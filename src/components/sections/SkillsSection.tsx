import React from "react";
import { SkillCategory, SkillTier } from "@/types";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Cpu } from "lucide-react";

const TIERS: { tier: SkillTier; label: string; badge: "primary" | "standard"; className?: string }[] = [
  { tier: "core", label: "Core: daily driver", badge: "primary" },
  { tier: "working", label: "Working: shipped with it recently", badge: "standard" },
  { tier: "familiar", label: "Familiar", badge: "standard", className: "opacity-60" },
];

const TIER_ORDER: Record<SkillTier, number> = { core: 0, working: 1, familiar: 2 };

interface SkillsSectionProps {
  skillCategories: SkillCategory[];
}

export function SkillsSection({ skillCategories }: SkillsSectionProps) {
  return (
    <section id="skills" className="py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 space-y-10">
        {/* Section Header */}
        <div className="space-y-2">
          <div className="flex items-center gap-2 text-xs font-mono text-primary uppercase tracking-wider">
            <Cpu className="w-4 h-4" />
            <span>TECHNICAL PROFICIENCY</span>
          </div>
          <h2 className="text-3xl font-bold font-sans text-text-main">
            Skills & Core Competencies
          </h2>
          <p className="text-sm text-text-muted max-w-xl">
            Tiered honestly: what I reach for every day, what I&apos;ve
            shipped with recently, and what I&apos;ve used but wouldn&apos;t
            lead with.
          </p>
          <ul className="flex flex-wrap gap-2 pt-2">
            {TIERS.map(({ tier, label, badge, className }) => (
              <li key={tier}>
                <Badge variant={badge} className={className}>
                  {label}
                </Badge>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((cat) => (
            <Card key={cat.category} hoverable className="space-y-4">
              <h3 className="text-lg font-bold font-sans text-text-main border-b border-border/60 pb-2">
                {cat.category}
              </h3>
              <div className="flex flex-wrap gap-2.5">
                {[...cat.skills]
                  .sort((a, b) => TIER_ORDER[a.tier] - TIER_ORDER[b.tier])
                  .map((skill) => {
                    const tier = TIERS.find((t) => t.tier === skill.tier)!;
                    return (
                      <Badge
                        key={skill.name}
                        variant={tier.badge}
                        className={tier.className}
                        title={tier.label}
                      >
                        {skill.name}
                      </Badge>
                    );
                  })}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
