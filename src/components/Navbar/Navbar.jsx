import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import styles from './Navbar.module.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className={styles.navbar}>
      <div className={styles.container}>
        {/* Brand Logo */}
        <div className={styles.logo}>
          <Link to="/" className="flex items-center gap-2">
            <img src="/BarberTopLOgo.svg" alt="BarberTop Logo" width="48" height="48" className="inline-block" />
          </Link>
        </div>

        {/* Navigation Links (Desktop) */}
        <div className={styles.navLinks}>
          <Link to="/" className={styles.navLink}>Portfolio</Link>
          <Link to="/" className={styles.navLink}>Services</Link>
          <Link to="/" className={styles.navLink}>Appointments</Link>
        </div>

        {/* Actions */}
        <div className={styles.rightSection}>
          <div className={styles.actions}>
            <Link to="/signin" className={styles.signInBtn}>Sign in</Link>
            <Link to="/signup" className={styles.signUpBtn}>Sign up</Link>
          </div>


          {/* Mobile Menu Toggle */}
          <button 
            className={styles.menuToggle}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className="material-symbols-outlined">
              {isMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMenuOpen && (
        <div className={styles.mobileMenu}>
          <a href="#" className={styles.mobileNavLink} onClick={() => setIsMenuOpen(false)}>Portfolio</a>
          <a href="#" className={styles.mobileNavLink} onClick={() => setIsMenuOpen(false)}>Services</a>
          <a href="#" className={styles.mobileNavLink} onClick={() => setIsMenuOpen(false)}>Appointments</a>
        </div>
      )}
    </nav>

  );
};

export default Navbar;
