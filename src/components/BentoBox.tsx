import styles from './BentoBox.module.css';

interface BentoItemProps {
    title: string;
    description: string;
    className?: string;
    bgImage?: string;
    image?: string; // Add this alias since page.tsx sends 'image'
    span?: 1 | 2 | 3;
}

interface BentoBoxProps {
    items: BentoItemProps[];
}

export default function BentoBox({ items }: BentoBoxProps) {
    return (
        <section className={styles.section}>
            <div className={styles.grid}>
                {items.map((item, index) => {
                    const bg = item.image || item.bgImage; // Resolve alias
                    return (
                        <div
                            key={index}
                            className={`${styles.card} ${item.span === 2 ? styles.span2 : item.span === 3 ? styles.span3 : ''}`}
                            style={bg ? { backgroundImage: `url(${bg})` } : {}}
                        >
                            <div className={styles.content}>
                                <h3 className={styles.title}>{item.title}</h3>
                                <p className={styles.description}>{item.description}</p>
                            </div>
                            {bg && <div className={styles.overlay} />}
                        </div>
                    );
                })}
            </div>
        </section>
    );
}
