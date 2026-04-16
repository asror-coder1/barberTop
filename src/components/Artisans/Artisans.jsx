import React from 'react';
import styles from './Artisans.module.css';

const Artisans = () => {
  const artisans = [
    {
      id: 1,
      name: 'Farrux J.',
      location: 'Tashkent City',
      specialty: 'Master Tailor Cuts',
      rating: '4.9 (240+)',
      tag: 'Premium',
      tagColor: 'var(--secondary-container)',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAo-_WaT-2ChEq-a8iJTKDftLHuNaAyjNNlApiyaDJ__QZ3wRUriA6NxvjT7b9zozsTcTjlrLWckhDIe4yoG9paNMW7-f30gG9lLPJ24JeV8-4enWhS83xWVKkp64Xckjbf-y4AQDKDb-W9Kp5u2o9kJxcJ9QVoLaBkQ-zNZTA2GMpE6g8jeLGdn1_kT_ed5Jf8-GUlts_ykM3nRbJiFcpI1FcH_qLNeIN65lb2bKF1-faaFdT-az43POSeeAc0fRpZ9P_2ERcRnQ'
    },
    {
      id: 2,
      name: 'Dmitriy R.',
      location: 'Samarkand',
      specialty: 'Beard Architect',
      rating: '5.0 (180+)',
      tag: 'Classic',
      tagColor: 'rgba(255, 255, 255, 0.2)',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDPlT-wd4zg7iDcKxx2C3du0tYy_0f7EzwERxBCVxF0E4S638JmBRDcHFJJxS_19bP18Q8UpXVyGncBhgqK8jIZoVFVEKz3G-XXl8PKclfiTXkhZ4juKMFrdljXHelsxcVX5cXgp7juX8naWVlo0tYyIvvGMOwgtOl3bWThEfwUxOkffvKYwXx2moHtgxexDOyMpiUWteerU8JRLzlVlulRTHly6YP3deqGG9eN6oy_Q-0D6hsuLbqsQ1oqn4NX925DoQ1R775GpA'
    },
    {
      id: 3,
      name: 'Olim M.',
      location: 'Bukhara',
      specialty: 'Vintage Style Specialist',
      rating: '4.8 (320+)',
      tag: 'Elite',
      tagColor: 'var(--secondary-container)',
      image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbdVRb-cbxFcr7q77maNGqPj-kb3P9w3HNomMOx8kxHKlv5XJjcgrM8ThKYdPpRgXnYQrt8vCllCuEq5U9Rodl0wABQp00XIGETpYNmsZ6FwaD4oAkiwKwO0bbW90_W2-Rh3DEoxEFmzwWJ-fGwU_e3z4q5PcIhcTVX2637Qb_7jTLAfdEj4m-emsZjWfzsvu8MIjZb8vBRVA2AqkaDMlTOdcDhOZ2WO1HV8GrKklNPUtJJ0DjXMvSDr2_5PIzNO2VAmUsKg1z2Q'
    }
  ];

  return (
    <section className={styles.artisans}>
      <div className={styles.container}>
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>Featured Artisans</h2>
            <p className={styles.subtitle}>The highest rated professionals in the Elite network.</p>
          </div>
          <button className={styles.viewAllBtn}>
            <span>View all</span>
            <span className="material-symbols-outlined">arrow_right_alt</span>
          </button>
        </div>
        
        <div className={styles.carousel}>
          {artisans.map((artisan) => (
            <div key={artisan.id} className={styles.card}>
              <div className={styles.imageContainer}>
                <img src={artisan.image} alt={artisan.name} className={styles.image} />
                <div className={styles.overlay}>
                  <h4 className={styles.artisanName}>{artisan.name}</h4>
                  <p className={styles.artisanDetails}>
                    {artisan.location} • {artisan.specialty}
                  </p>
                  <div className={styles.labelGroup}>
                    <span 
                      className={styles.premiumLabel}
                      style={{ backgroundColor: artisan.tagColor, color: artisan.tag === 'Classic' ? 'white' : 'var(--primary)' }}
                    >
                      {artisan.tag}
                    </span>
                    <div className={styles.ratingGroup}>
                      <span className="material-symbols-outlined" style={{fontVariationSettings: '"FILL" 1'}}>
                        star
                      </span>
                      <span className={styles.ratingText}>{artisan.rating}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Artisans;
