import styles from "./HeroSection.module.css";

interface HeroSectionProps {
  heading: string;
  subheading: string;
  ctaLabel: string;
  ctaHref?: string;
  onCtaClick?: () => void;
}

export function HeroSection({
  heading,
  subheading,
  ctaLabel,
  ctaHref,
  onCtaClick,
}: HeroSectionProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <h1 className={styles.heading}>{heading}</h1>
        <p className={styles.subheading}>{subheading}</p>
        {ctaHref ? (
          <a href={ctaHref} className={styles.cta}>
            {ctaLabel}
          </a>
        ) : (
          <button type="button" onClick={onCtaClick} className={styles.cta}>
            {ctaLabel}
          </button>
        )}
      </div>
    </section>
  );
}
