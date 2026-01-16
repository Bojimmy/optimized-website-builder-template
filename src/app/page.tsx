import Hero from "@/components/Hero";
import FeatureGrid from "@/components/FeatureGrid";
import BentoBox from "@/components/BentoBox";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.main}>
      <Hero
        title="Optimized Website Builder"
        subtitle="Build faster, better, and more efficiently with our agentic-first Next.js template."
        ctaText="Start Building"
        ctaLink="#"
      />

      <FeatureGrid
        title="Core Features"
        subtitle="Everything you need to ship premium websites at warp speed."
        features={[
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
        ]}
      />

      <section className={styles.bentoSection}>
        <h2 className={styles.sectionTitle}>Built for Scale</h2>
        <BentoBox
          items={[
            {
              title: "Design System",
              description: "Integrated CSS variables and typography tokens.",
              span: 2,
            },
            {
              title: "Dark Mode",
              description: "Native support for light and dark themes.",
              span: 1,
            },
            {
              title: "SEO Ready",
              description: "Built-in meta tags and semantic HTML structure.",
              span: 1,
            },
            {
              title: "TypeScript",
              description: "Type safety for robust and maintainable code.",
              span: 2,
            }
          ]}
        />
      </section>
    </main>
  );
}
