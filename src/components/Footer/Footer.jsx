import React from 'react';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topSection}>
          <div className={styles.brandCol}>
            <div className={styles.brandLogo}>
              <img src="/BarberTopLOgo.svg" alt="BarberTop Logo" width="48" height="48" className="inline-block" />
            </div>
            <p className={styles.brandDesc}>
              The definitive platform for elite grooming experiences in
              Uzbekistan. Precision, style, and ease.
            </p>
            <div className={styles.socials}>
              <a href="#" className={styles.socialLink}>
                <span className="material-symbols-outlined">public</span>
              </a>
              <a href="#" className={styles.socialLink}>
                <span className="material-symbols-outlined">chat_bubble</span>
              </a>
            </div>
          </div>

          <div>
            <h5 className={styles.colTitle}>Platform</h5>
            <ul className={styles.linksList}>
              <li><a href="#">Browse Barbers</a></li>
              <li><a href="#">Mobile App</a></li>
              <li><a href="#">Gift Cards</a></li>
              <li><a href="#">Safety</a></li>
            </ul>
          </div>

          <div>
            <h5 className={styles.colTitle}>For Barbers</h5>
            <ul className={styles.linksList}>
              <li><a href="#">Partner with Us</a></li>
              <li><a href="#">Business Dashboard</a></li>
              <li><a href="#">Success Stories</a></li>
              <li><a href="#">Support</a></li>
            </ul>
          </div>

          <div>
            <h5 className={styles.colTitle}>Newsletter</h5>
            <p className={styles.newsText}>
              Get style tips and exclusive offers.
            </p>
            <div className={styles.newsletterForm}>
              <input
                className={styles.newsInput}
                placeholder="Email address"
                type="email"
              />
              <button className={styles.newsBtn}>
                <span className="material-symbols-outlined">chevron_right</span>
              </button>
            </div>
          </div>
        </div>

        <div className={styles.bottomSection}>
          <div>© 2024 Elite Grooming Network. All rights reserved.</div>
          <div className={styles.bottomLinks}>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
