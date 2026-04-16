import React from 'react';
import styles from './Process.module.css';

const Process = () => {
  const steps = [
    {
      id: 1,
      icon: 'location_on',
      title: 'Discover',
      description: 'Browse high-end barbershops based on your location and style preferences. Filter by expert techniques.',
      bgColor: 'var(--secondary-fixed)',
      iconColor: 'var(--secondary)',
    },
    {
      id: 2,
      icon: 'calendar_month',
      title: 'Schedule',
      description: 'Book in real-time. No more waiting on the phone. Our digital ledger ensures your spot is secured instantly.',
      bgColor: 'var(--primary-fixed)',
      iconColor: 'var(--on-primary-fixed)',
    },
    {
      id: 3,
      icon: 'content_cut',
      title: 'Transform',
      description: 'Walk in, experience a premium bespoke service, and walk out looking your absolute best.',
      bgColor: 'var(--secondary-container)',
      iconColor: 'white',
    },
  ];

  return (
    <section className={styles.process}>
      <div className={styles.container}>
        <div className={styles.header}>
          <h2 className={styles.title}>The Atelier Process</h2>
          <p className={styles.subtitle}>Three simple steps to redefine your grooming ritual.</p>
        </div>
        
        <div className={styles.grid}>
          {steps.map((step) => (
            <div key={step.id} className={styles.card}>
              <div 
                className={styles.iconWrapper}
                style={{ backgroundColor: step.bgColor }}
              >
                <span 
                  className="material-symbols-outlined"
                  style={{ color: step.iconColor, fontSize: '32px' }}
                >
                  {step.icon}
                </span>
              </div>
              <h3 className={styles.cardTitle}>{step.title}</h3>
              <p className={styles.cardDescription}>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
