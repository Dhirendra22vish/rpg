'use client';

import React, { useRef, useState, useEffect } from 'react';
import { BIRTHDAY_CONFIG } from '../app/config';
import styles from './VideoSection.module.css';

export const VideoSection: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const defaultPlaceholder = "https://assets.mixkit.co/videos/preview/mixkit-funny-cat-reaction-40618-large.mp4";
  const configUrl = BIRTHDAY_CONFIG.videoUrl;
  const initialSrc = (configUrl && configUrl !== defaultPlaceholder) ? configUrl : "";

  const [activeSrc, setActiveSrc] = useState<string>(initialSrc);

  useEffect(() => {
    if (!initialSrc) {
      fetch('/video.mp4', { method: 'HEAD' })
        .then((res) => {
          if (res.ok) {
            setActiveSrc('/video.mp4');
          } else {
            setActiveSrc(configUrl || defaultPlaceholder);
          }
        })
        .catch(() => {
          setActiveSrc(configUrl || defaultPlaceholder);
        });
    }
  }, [initialSrc, configUrl]);

  return (
    <div className={styles.card}>
      <div className={styles.infoWrapper}>
        <h2 className={styles.sectionHeader}>🎥 Vivek Ke Liye Special Birthday Wish</h2>
        <p className={styles.introText}>
          Hamare sabse pyaare aur Qutub Minar se bhi lambe pookie ko janamdin ki dher saari shubhkaamnaayein! Janamdin ka special video dekhne ke liye play karein! 🎂✨
        </p>
      </div>

      <div className={styles.stickerWrapper}>
        <div className={styles.stickerContainer}>
          <div className={styles.stickerScreen}>
            {activeSrc ? (
              <video 
                ref={videoRef}
                src={activeSrc} 
                controls 
                className={styles.videoPlayer}
                poster="/images/friend3.jpg"
              >
                Your browser does not support the video tag.
              </video>
            ) : (
              <div className={styles.tuningText}>Tuning...</div>
            )}
            <div className={styles.scanlines} />
          </div>
          <div className={styles.stickerLabel}>VIVEK.MP4 🎬</div>
        </div>
      </div>
    </div>
  );
};

export default VideoSection;
