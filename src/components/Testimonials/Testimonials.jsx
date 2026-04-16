import React from 'react';
import styles from './Testimonials.module.css';

const Testimonials = () => {
  const stats = [
    { label: 'Monthly Sessions', value: '15k+' },
    { label: 'Avg User Rating', value: '4.9/5' },
    { label: 'Master Artisans', value: '850+' },
    { label: 'Satisfaction Rate', value: '100%' },
  ];

  return (
    <section className={styles.testimonials}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.content}>
            <h2 className={styles.title}>Stories from our Gentlemen</h2>
            
            <blockquote className={styles.quote}>
              <span className={`material-symbols-outlined ${styles.quoteIcon}`}>
                format_quote
              </span>
              <p className={styles.quoteText}>
                "The Sartorial has completely changed how I manage my
                grooming. The quality of barbers is unmatched in Tashkent.
                It feels like a concierge service for your hair."
              </p>
              <footer className={styles.quoteFooter}>
                <div className={styles.avatar}>
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB5HKBItUZ0Gilry_wwUrrHe6ur3O7zeCFqLbyUqlHXF0Fh71L1kRp45yirF5dpHZ9rCrK9TTklMfU6KhLzPo5c0mMcFFScxjs-lImq0WPiKTdWmvYNgERPaD4_kojDVx4GfkR8ReWt14-nf2Q-X3Hrh2U-rrTffA3C2uVtN0mrAcy0WeZEO3slGymEV_E3pMphAF3SKVs-B8GFkdxsZeJrChKJbmO5hAHQxxleRU3JcLRw6uL9PbQzzNRgLvYwF1Rti4OcsSDJhQ"
                    alt="Rustam V."
                  />
                </div>
                <div>
                  <p className={styles.authorName}>Rustam V.</p>
                  <p className={styles.authorRole}>CEO, InnovateUZ</p>
                </div>
              </footer>
            </blockquote>
          </div>

          <div className={styles.statsGrid}>
            {stats.map((stat, index) => (
              <div key={index} className={`${styles.statCard} ${index === 0 ? styles.offsetDown : ''}`}>
                <p className={styles.statValue}>{stat.value}</p>
                <p className={styles.statLabel}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
