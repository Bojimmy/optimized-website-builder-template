import styles from './Hero.module.css';

interface HeroProps {
    title: string;
    subtitle: string;
    ctaText?: string;
    ctaLink?: string;
    backgroundImage?: string;
}

export default function Hero({ title, subtitle, ctaText = "Get Started", ctaLink = "#", backgroundImage }: HeroProps) {
    return (
        <section className={styles.hero} style={backgroundImage ? { backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.6)), url(${backgroundImage})`, backgroundSize: 'cover', backgroundPosition: 'center' } : undefined}>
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
            {!backgroundImage && <div className={styles.backgroundGlow} aria-hidden="true" />}
        </section>
    );
}
