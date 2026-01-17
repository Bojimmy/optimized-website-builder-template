import Hero from "@/components/Hero";
import FeatureGrid from "@/components/FeatureGrid";
import BentoBox from "@/components/BentoBox";
import styles from "./page.module.css";
import fs from 'fs';
import path from 'path';

async function getSiteContent() {
  try {
    const contentPath = path.join(process.cwd(), 'content.json');
    if (fs.existsSync(contentPath)) {
      const data = fs.readFileSync(contentPath, 'utf8');
      return JSON.parse(data);
    }
  } catch (e) {
    console.error("Could not load content.json", e);
  }
  return null;
}

export default async function Home() {
  const scraped = await getSiteContent();

  const heroTitle = scraped?.hero?.title || "Optimized Website Builder";
  const heroSubtitle = scraped?.hero?.subtitle || "Build faster, better, and more efficiently with our agentic-first Next.js template.";

  const features = scraped?.features?.length > 0 ? scraped.features : [
    {
      title: "Agentic First",
      description: "Built-in skills for AI agents to optmize assets and code autonomously.",
      icon: <span>🤖</span>
    },
    {
      title: "Modular Components",
      description: "Pre-built, responsive components like Hero, Bento Box, and Feature Grids.",
      icon: <span>🧩</span>
    },
    {
      title: "Performance",
      description: "Optimized by default with WebP conversion skills and Next.js best practices.",
      icon: <span>⚡</span>
    }
  ];

  // Use first image for Hero if available
  const heroImage = scraped?.images?.[0] || undefined;

  const bentoBoxItems = scraped?.bentoBoxItems?.length > 0 ? scraped.bentoBoxItems : [
    {
      title: "Design System",
      description: "Integrated CSS variables and typography tokens.",
      span: 2,
      image: scraped?.images?.[1]
    },
    {
      title: "Dark Mode",
      description: "Native support for light and dark themes.",
      span: 1,
      image: scraped?.images?.[2]
    },
    {
      title: "SEO Ready",
      description: "Built-in meta tags and semantic HTML structure.",
      span: 1,
      image: scraped?.images?.[3]
    },
    {
      title: "TypeScript",
      description: "Type safety for robust and maintainable code.",
      span: 2,
      image: scraped?.images?.[4]
    }
  ];

  return (
    <main className={styles.main}>
      <Hero
        title={heroTitle}
        subtitle={heroSubtitle}
        ctaText="Start Building"
        ctaLink="#"
        backgroundImage={heroImage}
      />

      <FeatureGrid
        title={scraped ? "Your Content, Upgraded" : "Core Features"}
        subtitle={scraped ? `Reimagined from ${scraped.source_url}` : "Everything you need to ship premium websites at warp speed."}
        features={features}
      />

      <section className={styles.bentoSection}>
        <h2 className={styles.sectionTitle}>Built for Scale</h2>
        <BentoBox items={bentoBoxItems} />
      </section>
    </main>
  );
}
