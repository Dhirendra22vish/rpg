'use client';

import React, { useState, useRef, useEffect } from 'react';
import { BIRTHDAY_CONFIG } from './config';
import { Confetti, ConfettiRef } from '../components/Confetti';
import { VinylPlayer } from '../components/VinylPlayer';
import { Quiz } from '../components/Quiz';
import { RoastGenerator } from '../components/RoastGenerator';
import { VideoSection } from '../components/VideoSection';
import styles from './page.module.css';

export default function Home() {
  const [started, setStarted] = useState(false);
  const [activePhotoIdx, setActivePhotoIdx] = useState(0);
  const [balloonArray, setBalloonArray] = useState<{ id: number; left: string; symbol: string; delay: string; duration: string; floatX: string; floatAngle: string }[]>([]);
  const confettiRef = useRef<ConfettiRef>(null);

  // Generate balloons/pookie items dynamically on client side to avoid SSR mismatch
  useEffect(() => {
    const symbols = ['💖', '✨', '🎀', '🧸', '🌸', '💫', '🎈'];
    const balloons = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: `${5 + Math.random() * 90}%`,
      symbol: symbols[Math.floor(Math.random() * symbols.length)],
      delay: `${Math.random() * 15}s`,
      duration: `${10 + Math.random() * 8}s`,
      floatX: `${(Math.random() - 0.5) * 50}px`,
      floatAngle: `${(Math.random() - 0.5) * 20}deg`,
    }));
    // Use setTimeout to avoid synchronous state update in render flow
    const timer = setTimeout(() => {
      setBalloonArray(balloons);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  const handleStart = () => {
    setStarted(true);
    // Wait for DOM to update and trigger confetti
    setTimeout(() => {
      confettiRef.current?.trigger();
    }, 100);
  };

  const handleTriggerConfetti = () => {
    confettiRef.current?.trigger();
  };

  const nextPhoto = () => {
    setActivePhotoIdx((prev) => (prev + 1) % BIRTHDAY_CONFIG.photos.length);
  };

  const prevPhoto = () => {
    setActivePhotoIdx((prev) => (prev - 1 + BIRTHDAY_CONFIG.photos.length) % BIRTHDAY_CONFIG.photos.length);
  };

  if (!started) {
    return (
      <main className={styles.introMain}>
        <div className={styles.warningGlow} />
        
        <div className={styles.introCard}>
          <div className={styles.warningIcon}>🎀</div>
          <h1 className={styles.warningHeader}>🔒 THE POOKIE FILE PORTAL 💖</h1>
          <p className={styles.warningDescription}>
            Welcome! This cute server contains highly confidential logs of our Pookie 
            <strong> {BIRTHDAY_CONFIG.friendName}</strong>. Proceeding will expose tall-boy shyness, 
            excessive chai consumption, and questionable life decisions.
          </p>

          <button onClick={handleStart} className={styles.unlockBtn}>
            <span>UNLOCK POOKIE&apos;S FILE (Papa is watching) 🔐</span>
            <div className={styles.btnGlow} />
          </button>
          
          <span className={styles.authorizedNote}>
            Authorized Pookies only. (Otherwise, Papa is getting the double-belt! 👡)
          </span>
        </div>
      </main>
    );
  }

  return (
    <main className={styles.appMain}>
      <Confetti ref={confettiRef} />
      
      {/* Floating pookie items background */}
      <div className="balloon-container">
        {balloonArray.map((b) => (
          <div
            key={b.id}
            className="balloon"
            style={{
              left: b.left,
              animationDelay: b.delay,
              animationDuration: b.duration,
              '--float-x': b.floatX,
              '--float-angle': b.floatAngle,
            } as React.CSSProperties}
          >
            {b.symbol}
          </div>
        ))}
      </div>

      <div className={styles.contentWrapper}>
        {/* Header Section */}
        <header className={styles.header}>
          <div className={styles.titleGlow} />
          <h1 className={styles.mainTitle}>
            🎀 HAPPY BIRTHDAY TO OUR POOKIE, <span className={styles.neonText}>{BIRTHDAY_CONFIG.friendName}</span>! 💖
          </h1>
          <p className={styles.subTitle}>
            A highly scientific, Papa-approved investigation into your cute and questionable habits.
          </p>
        </header>

        {/* Dashboard Grid */}
        <section className={styles.gridSection}>
          {/* Stats Component */}
          <div className={styles.dashboardCard}>
            <h2 className={styles.sectionHeader}>📊 Core Pookie Diagnostics</h2>
            <div className={styles.statsGrid}>
              {BIRTHDAY_CONFIG.stats.map((stat, idx) => (
                <div key={idx} className={styles.statRow}>
                  <div className={styles.statMeta}>
                    <span className={styles.statLabel}>{stat.icon} {stat.label}</span>
                    <span className={styles.statValue}>{stat.value}</span>
                  </div>
                  <div className={styles.statBarTrack}>
                    <div
                      className={styles.statBarFill}
                      style={{ width: `${stat.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Photos Polaroid Slider */}
          <div className={styles.dashboardCard}>
            <h2 className={styles.sectionHeader}>📸 Classified Pookie Snaps (Exhibit A)</h2>
            
            <div className={styles.sliderContainer}>
              <div className={styles.polaroidFrame}>
                <div className={styles.polaroidImageWrapper}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={BIRTHDAY_CONFIG.photos[activePhotoIdx].url}
                    alt="Evidence of friend"
                    className={styles.polaroidImg}
                  />
                </div>
                <div className={styles.polaroidCaption}>
                  <p>{BIRTHDAY_CONFIG.photos[activePhotoIdx].caption}</p>
                </div>
              </div>
              
              <div className={styles.sliderControls}>
                <button onClick={prevPhoto} className={styles.navBtn}>◀ Prev</button>
                <span className={styles.sliderIndicator}>
                  {activePhotoIdx + 1} / {BIRTHDAY_CONFIG.photos.length}
                </span>
                <button onClick={nextPhoto} className={styles.navBtn}>Next ▶</button>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Features Row */}
        <section className={styles.gridSection}>
          <RoastGenerator roasts={BIRTHDAY_CONFIG.roasts} friendName={BIRTHDAY_CONFIG.friendName} />
          
          <Quiz questions={BIRTHDAY_CONFIG.quiz} friendName={BIRTHDAY_CONFIG.friendName} />
        </section>

        {/* Video Logs Section */}
        <section className={styles.gfSection}>
          <VideoSection />
        </section>

        {/* Celebration Buttons */}
        <section className={styles.celebrationSection}>
          <h2 className={styles.finalGreeting}>Have a legendary birthday, you absolute legend! (Ab Treat De Bhaai! 🎂)</h2>
          
          <div className={styles.btnRow}>
            <button onClick={handleTriggerConfetti} className={styles.confettiBtn}>
              🎉 Launch Confetti Storm!
            </button>
          </div>
        </section>
      </div>

      {/* Floating Vinyl Music Controller */}
      <div className={styles.stickyMusic}>
        <VinylPlayer songUrl={BIRTHDAY_CONFIG.musicPath} friendName={BIRTHDAY_CONFIG.friendName} />
      </div>
    </main>
  );
}
