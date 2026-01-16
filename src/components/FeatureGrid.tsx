import styles from './FeatureGrid.module.css';

interface Feature {
    title: string;
    description: string;
    icon?: React.ReactNode;
}

interface FeatureGridProps {
    title: string;
    subtitle?: string;
    features: Feature[];
}

export default function FeatureGrid({ title, subtitle, features }: FeatureGridProps) {
    return (
        <section className={styles.section}>
            <div className={styles.header}>
                <h2 className={styles.title}>{title}</h2>
                {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
            </div>
            <div className={styles.grid}>
                {features.map((feature, index) => (
                    <div key={index} className={styles.card}>
                        {feature.icon && <div className={styles.icon}>{feature.icon}</div>}
                        <h3 className={styles.cardTitle}>{feature.title}</h3>
                        <p className={styles.cardDescription}>{feature.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
}
