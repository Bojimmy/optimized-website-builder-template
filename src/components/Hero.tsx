import styles from './Hero.module.css';

interface HeroProps {
    title: string;
    subtitle: string;
    ctaText?: string;
    ctaLink?: string;
}

export default function Hero({ title, subtitle, ctaText = "Get Started", ctaLink = "#" }: HeroProps) {
    return (
        <section className={styles.hero}>
            <div className={styles.content}>
                <h1 className={styles.title}>
                    {title}
                </h1>
                <p className={styles.subtitle}>{subtitle}</p>
                <div className={styles.actions}>
                    <a href={ctaLink} className={styles.primaryCta}>
                        {ctaText}
                    </a>
                    <a href="#" className={styles.secondaryCta}>
                        Learn More
                    </a>
                </div>
            </div>
            <div className={styles.backgroundGlow} aria-hidden="true" />
        </section>
    );
}
