import React from 'react';
import styles from './Hero.module.css';

const Hero = () => {
  return (
    <section className={styles.hero}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.badgeWrapper}>
            <div className={styles.badge}>
              <span className={styles.badgeText}>Elite Barber Network</span>
            </div>
          </div>
          
          <h1 className={styles.title}>
            Premium Grooming, Effortlessly Booked
          </h1>
          
          <p className={styles.description}>
            Experience the gold standard of male grooming. Connect with
            Uzbekistan's master barbers in a seamless digital atelier.
          </p>
          
          <div className={styles.buttonGroup}>
            <button className={`${styles.btn} ${styles.btnPrimary}`}>
              Sartaroshni topish
            </button>
            <button className={`${styles.btn} ${styles.btnSecondary}`}>
              Sartarosh sifatida qo'shilish
            </button>
          </div>
        </div>

        <div className={styles.imageWrapper}>
          <div className={styles.mainImageContainer}>
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXaRmWZyVeLSGQ_8FpFXVjZS5hd8LLyTJVoDa5RY4n8Xtwds__bfPH_bg7NRJoQbubk91WA0cBgi9YQGXE1yKt0q7SvMkv714WlsG8NsaBu9W7MaO18cW6BIjtxQnY56w_bKAIYhfdNDrnp2yPR5CZBlX9Psa2CByRcK7DTUB1c3yL8KYN5BLPNSJ55FPpLk_9bImf1VhQ_UzGJXN1D2Zscji2zavInRdc3gZaJy3ITS9VK7GJriQW49a3nufkFzhNEj4WsH0vrw"
              alt="Elite Barbering"
              className={styles.mainImage}
            />
          </div>
          
          {/* Glass floating badge */}
          <div className={styles.floatingBadge}>
            <div className={styles.barberInfo}>
              <div className={styles.avatar}>
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxsVQIXTQWAMRoryZtA2fkyuHMhPTO0z3IlPzdx95NOJqvbkxQBFQ8SsjYHK80v-bsN9iq2zBwc1VYsk4_CBJ5eJvmZzbe9b4YnMapUkew0rYbQhWsocsE8htH316gSgkKC3BjtV-6AZOIdj2iStKo7HTmPt-gbVX-CGIYntYUlF2uc_q02u-t48N3CeCOSvwEAqgiT0bmbhuVu1FUFi0mrZEOzV9nPMlPF_HhfblkvjjoLgvn05KaIAtP7-QFK4RuUG_m088eRg"
                  alt="Master Barber"
                />
              </div>
              <div>
                <p className={styles.barberName}>Azamat K.</p>
                <p className={styles.barberRole}>Top Rated</p>
              </div>
            </div>
            <div className={styles.rating}>
              {[...Array(5)].map((_, i) => (
                <span key={i} className="material-symbols-outlined" style={{fontVariationSettings: '"FILL" 1'}}>
                  star
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
