import React from 'react';
import styles from './CTA.module.css';

const CTA = () => {
  return (
    <section className={styles.cta}>
      <div className={styles.container}>
        <div className={styles.blobOne}></div>
        <div className={styles.blobTwo}></div>
        
        <div className={styles.content}>
          <h2 className={styles.title}>Ready for your best cut yet?</h2>
          <p className={styles.description}>
            Join thousands of gentlemen who have upgraded their grooming game.
          </p>
          <div className={styles.btnWrapper}>
            <button className={styles.btn}>
              Find a Barber
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;
