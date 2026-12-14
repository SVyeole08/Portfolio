import {
  about,
  education,
  projects,
  siteConfig,
  skills,
} from "../data/portfolio";

export function getSiteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return new URL(explicit.startsWith("http") ? explicit : `https://${explicit}`);
  }

  const platformHost =
    process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
    process.env.VERCEL_URL?.trim() ||
    process.env.RENDER_EXTERNAL_URL?.trim();

  if (platformHost) {
    return new URL(
      platformHost.startsWith("http") ? platformHost : `https://${platformHost}`,
    );
  }

  return new URL("http://localhost:3000");
}

export function getXHandle(url: string): string | undefined {
  const match = url.match(/(?:x\.com|twitter\.com)\/([A-Za-z0-9_]+)/i);
  return match ? `@${match[1]}` : undefined;
}

const skillKeywords = skills.flatMap((group) => group.items);

export const siteSeo = {
  title: `${siteConfig.name} | ${siteConfig.role.replace(" | ", " · ")}`,
  shortTitle: siteConfig.name,
  description: `${siteConfig.intro} Exploring Statistics, Machine Learning, FastAPI, Python, and Software Engineering.`,
  keywords: Array.from(
    new Set([
      siteConfig.name,
      "Sarvadnya Yeole portfolio",
      "Statistics Student",
      "AI/ML Developer",
      "Data Science",
      "Machine Learning",
      "Software Engineering",
      siteConfig.location,
      ...skillKeywords,
      ...projects.map((p) => p.title),
    ]),
  ),
};

export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildPortfolioJsonLd(siteUrl: URL) {
  const origin = siteUrl.toString().replace(/\/+$/, "");
  const personId = `${origin}/#person`;
  const websiteId = `${origin}/#website`;
  const pageId = `${origin}/#profilepage`;
  const primaryEdu = education[0];

  const projectEntities = projects
    .filter((p) => p.featured)
    .map((project, index) => ({
      "@type": "SoftwareApplication",
      "@id": `${origin}/#project-${project.slug}`,
      position: index + 1,
      name: project.title,
      description: project.description,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Web",
      url: project.demo,
      sameAs: [project.github, ...(project.docs ? [project.docs] : [])],
      keywords: project.stack.join(", "),
      author: { "@id": personId },
    }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: origin,
        name: `${siteConfig.name} Portfolio`,
        description: siteSeo.description,
        inLanguage: "en",
        publisher: { "@id": personId },
      },
      {
        "@type": "ProfilePage",
        "@id": pageId,
        url: origin,
        name: siteSeo.title,
        description: siteSeo.description,
        inLanguage: "en",
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": personId },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${origin}${siteConfig.profileImage}`,
          caption: `Portrait of ${siteConfig.name}`,
        },
      },
      {
        "@type": "Person",
        "@id": personId,
        name: siteConfig.name,
        url: origin,
        image: `${origin}${siteConfig.profileImage}`,
        email: `mailto:${siteConfig.email}`,
        jobTitle: siteConfig.role,
        description: `${siteConfig.intro} ${about.paragraphs.join(" ")}`,
        homeLocation: {
          "@type": "Place",
          name: siteConfig.location,
        },
        ...(primaryEdu
          ? {
              alumniOf: {
                "@type": "CollegeOrUniversity",
                name: primaryEdu.institution,
              },
              hasCredential: {
                "@type": "EducationalOccupationalCredential",
                name: primaryEdu.title,
                educationalLevel: "Undergraduate",
                recognizedBy: {
                  "@type": "CollegeOrUniversity",
                  name: "Kavayitri Bahinabai Chaudhari North Maharashtra University, Jalgaon",
                },
              },
            }
          : {}),
        knowsAbout: skillKeywords,
        sameAs: [siteConfig.github, siteConfig.linkedin, siteConfig.x],
        mainEntityOfPage: { "@id": pageId },
      },
      {
        "@type": "ItemList",
        "@id": `${origin}/#projects`,
        name: "Featured Projects",
        numberOfItems: projectEntities.length,
        itemListElement: projectEntities.map((entity, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          item: entity,
        })),
      },
    ],
  };
}

