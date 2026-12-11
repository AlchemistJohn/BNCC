"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "@/app/landing.module.css";

export function LandingPage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [controlVisible, setControlVisible] = useState(true);

  const playVideo = useCallback(async () => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      await video.play();
      setPlaying(true);
      setPaused(false);
    } catch {
      setPlaying(false);
      setControlVisible(false);
    }
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleMotionPreference = () => {
      if (reducedMotion.matches) {
        videoRef.current?.pause();
        setPlaying(false);
        setControlVisible(false);
      } else {
        setControlVisible(true);
        void playVideo();
      }
    };
    const handleVisibility = () => {
      if (document.hidden) videoRef.current?.pause();
      else if (!paused) void playVideo();
    };

    reducedMotion.addEventListener("change", handleMotionPreference);
    document.addEventListener("visibilitychange", handleVisibility);
    handleMotionPreference();

    return () => {
      reducedMotion.removeEventListener("change", handleMotionPreference);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [paused, playVideo]);

  const toggleMotion = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) void playVideo();
    else {
      video.pause();
      setPlaying(false);
      setPaused(true);
    }
  };

  return (
    <div className={styles.landing}>
      <main className={styles.hero} id="home">
        <div className={`${styles.ambientGlow} ${styles.ambientGlowBlue}`} aria-hidden="true" />
        <div className={`${styles.ambientGlow} ${styles.ambientGlowGold}`} aria-hidden="true" />

        <header className={styles.siteHeader}>
          <a className={styles.brand} href="#home" aria-label="BNCC Inc Consulting home">
            <span className={styles.brandMark} aria-hidden="true">B</span>
            <span className={styles.brandCopy}><strong>BNCC INC</strong><small>CONSULTING</small></span>
          </a>

          <button className={styles.menuToggle} type="button" aria-expanded={menuOpen} aria-controls="primary-navigation" onClick={() => setMenuOpen((open) => !open)}>
            <span className={styles.srOnly}>Toggle navigation</span><span /><span />
          </button>

          <nav className={`${styles.primaryNav} ${menuOpen ? styles.navOpen : ""}`} id="primary-navigation" aria-label="Primary navigation">
            <a className={styles.active} href="#home" onClick={() => setMenuOpen(false)}>Home</a>
            <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
            <a href="#process" onClick={() => setMenuOpen(false)}>Our process</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          </nav>

          <a className={styles.headerCta} href="#contact">Book a consultation<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10M11 6l4 4-4 4" /></svg></a>
        </header>

        <section className={styles.heroContent} aria-labelledby="hero-title">
          <p className={styles.eyebrow}><span /> Strategic credit &amp; financial guidance</p>
          <h1 id="hero-title">Restore your credit.<br /><em>Reclaim your options.</em></h1>
          <p className={styles.heroIntro}>A clearer credit profile begins with a plan you can understand. We help you review, rebuild, and move forward with confidence.</p>
          <div className={styles.heroActions}>
            <a className={`${styles.button} ${styles.buttonPrimary}`} href="#contact">Start your credit review<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M5 10h10M11 6l4 4-4 4" /></svg></a>
          </div>
          <div className={styles.trustNote}>
            <span className={styles.trustIcon} aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 3 5.5 5.6v5.8c0 4.2 2.7 7.9 6.5 9.6 3.8-1.7 6.5-5.4 6.5-9.6V5.6L12 3Z" /><path d="m9 12 2 2 4-4" /></svg></span>
            <span><strong>Clear guidance, never empty promises.</strong><small>Every credit situation is reviewed individually.</small></span>
          </div>
        </section>

        <div className={`${styles.motionStage} ${playing ? styles.isPlaying : ""}`} aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img className={styles.motionPoster} src="/assets/media/bncc-hero-poster.webp" alt="" width="1920" height="1080" />
          <video ref={videoRef} className={styles.motionVideo} muted loop playsInline preload="metadata" poster="/assets/media/bncc-hero-poster.webp" tabIndex={-1} onPlaying={() => setPlaying(true)} onError={() => { setPlaying(false); setControlVisible(false); }}>
            <source src="/assets/media/bncc-hero-alpha.mov" type={'video/quicktime; codecs="hvc1"'} />
            <source src="/assets/media/bncc-hero-alpha.webm" type='video/webm; codecs="vp9"' />
          </video>
        </div>

        {controlVisible && (
          <button className={styles.motionControl} type="button" aria-pressed={paused} aria-label={paused ? "Play background animation" : "Pause background animation"} onClick={toggleMotion}>
            {paused ? <svg viewBox="0 0 20 20" aria-hidden="true"><path d="m7 5 8 5-8 5V5Z" /></svg> : <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6.5 5v10M13.5 5v10" /></svg>}
            <span>{paused ? "Play motion" : "Pause motion"}</span>
          </button>
        )}
      </main>

      <section className={styles.previewSection} id="services" aria-label="Services preview"><p>Focused support for your next move.</p></section>
      <span id="process" /><span id="about" /><span id="contact" />
    </div>
  );
}
