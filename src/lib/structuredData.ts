import experienceData from "@/data/experience.json";
import skillsData from "@/data/skills.json";
import { WorkExperience, SkillCategory } from "@/types";
import { PROFILE, withYears } from "@/lib/profile";

const SITE_URL = "https://davide.fedele.dev";

const experiences = experienceData as WorkExperience[];
const skillCategories = skillsData as SkillCategory[];

const currentRole = experiences.find((exp) => exp.isCurrent);

const knowsAbout = skillCategories
  .flatMap((category) => category.skills)
  .filter((skill) => skill.tier === "core")
  .map((skill) => skill.name);

export function getPersonJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": `${SITE_URL}/#person`,
        name: PROFILE.name,
        url: SITE_URL,
        image: `${SITE_URL}/headshot.webp`,
        jobTitle: PROFILE.title,
        description: withYears(PROFILE.bio.join(" ")),
        email: `mailto:${PROFILE.links.email}`,
        sameAs: [PROFILE.links.github, PROFILE.links.linkedin],
        knowsLanguage: PROFILE.languages,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Rome",
          addressCountry: "IT",
        },
        ...(currentRole && {
          worksFor: {
            "@type": "Organization",
            name: currentRole.company,
          },
        }),
        knowsAbout,
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: `${PROFILE.name} — Portfolio`,
        publisher: { "@id": `${SITE_URL}/#person` },
      },
      {
        "@type": "ProfilePage",
        "@id": `${SITE_URL}/#profilepage`,
        url: SITE_URL,
        name: `${PROFILE.name} | ${PROFILE.title}`,
        description: withYears(PROFILE.summary),
        isPartOf: { "@id": `${SITE_URL}/#website` },
        mainEntity: { "@id": `${SITE_URL}/#person` },
      },
    ],
  };
}
