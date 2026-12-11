"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import styles from "@/app/landing.module.css";
import { createDemoId, useDemoStore } from "@/lib/demo-store";

export function LandingPage() {
  const { update } = useDemoStore();
  const videoRef = useRef<HTMLVideoElement>(null);
  const userPausedRef = useRef(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [controlVisible, setControlVisible] = useState(true);
  const [requestSent, setRequestSent] = useState(false);

  const playVideo = useCallback(async () => {
    const video = videoRef.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    try {
      await video.play();
      userPausedRef.current = false;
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
        if (!userPausedRef.current) void playVideo();
      }
    };
    const handleVisibility = () => {
      if (document.hidden) videoRef.current?.pause();
      else if (!userPausedRef.current) void playVideo();
    };

    reducedMotion.addEventListener("change", handleMotionPreference);
    document.addEventListener("visibilitychange", handleVisibility);
    handleMotionPreference();

    return () => {
      reducedMotion.removeEventListener("change", handleMotionPreference);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [playVideo]);

  const toggleMotion = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      userPausedRef.current = false;
      void playVideo();
    }
    else {
      userPausedRef.current = true;
      video.pause();
      setPlaying(false);
      setPaused(true);
    }
  };

  const submitConsultation = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    update((current) => ({
      ...current,
      consultationRequests: [
        {
          id: createDemoId("consultation"),
          name: String(form.get("name") ?? ""),
          email: String(form.get("email") ?? ""),
          phone: String(form.get("phone") ?? ""),
          service: String(form.get("service") ?? ""),
          preferredDate: String(form.get("preferredDate") ?? ""),
          notes: String(form.get("notes") ?? ""),
          createdAt: new Date().toLocaleString(),
        },
        ...current.consultationRequests,
      ],
    }));
    event.currentTarget.reset();
    setRequestSent(true);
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

      <section className={styles.servicesSection} id="services">
        <div className={styles.sectionIntro}>
          <p className={styles.sectionEyebrow}>SERVICES</p>
          <h2>Focused support for your next move.</h2>
          <p>Every engagement begins with a clear review, a defined scope, and a plan built around your actual goals.</p>
        </div>
        <div className={styles.serviceGrid}>
          <article><span>01</span><h3>Personal credit guidance</h3><p>Understand your reports, identify inaccurate information, and build a practical improvement plan.</p></article>
          <article><span>02</span><h3>Business credit preparation</h3><p>Strengthen the foundations lenders review, from entity readiness to a more fundable profile.</p></article>
          <article><span>03</span><h3>Funding readiness</h3><p>Prepare for business or personal financing with clear milestones and realistic expectations.</p></article>
        </div>
      </section>

      <section className={styles.processSection} id="process">
        <div className={styles.sectionIntro}>
          <p className={styles.sectionEyebrow}>OUR PROCESS</p>
          <h2>A guided path, with no hidden steps.</h2>
        </div>
        <ol className={styles.processList}>
          <li><b>Consult</b><span>Tell us where you are and where you want to go.</span></li>
          <li><b>Review</b><span>Receive a clear assessment and appropriately classified proposal.</span></li>
          <li><b>Complete</b><span>Finish disclosures, agreements, intake, and required reviews.</span></li>
          <li><b>Progress</b><span>Follow verified milestones and communicate in one secure place.</span></li>
        </ol>
      </section>

      <section className={styles.aboutSection} id="about">
        <div><p className={styles.sectionEyebrow}>ABOUT BNCC</p><h2>Strategy before promises.</h2></div>
        <p>BNCC combines credit education, structured review, and financial preparation in a calm, transparent experience. We do not guarantee score increases, deletions, or funding approvals. We provide clear guidance and document every step.</p>
      </section>

      <section className={styles.contactSection} id="contact">
        <div className={styles.contactCopy}>
          <p className={styles.sectionEyebrow}>BOOK A CONSULTATION</p>
          <h2>Start with a conversation.</h2>
          <p>Submit your preferred date and focus area. This local development build records the request in the staff workspace without sending external messages or collecting payment.</p>
          <a href="/portal">Already a client? Open your portal</a>
        </div>
        <form className={styles.contactForm} onSubmit={submitConsultation}>
          <label>Full name<input name="name" required autoComplete="name" /></label>
          <div className={styles.formRow}>
            <label>Email<input type="email" name="email" required autoComplete="email" /></label>
            <label>Phone<input name="phone" required autoComplete="tel" /></label>
          </div>
          <div className={styles.formRow}>
            <label>Focus area<select name="service" required defaultValue=""><option value="" disabled>Select a service</option><option>Personal credit guidance</option><option>Business credit preparation</option><option>Funding readiness</option></select></label>
            <label>Preferred date<input type="date" name="preferredDate" required /></label>
          </div>
          <label>What would you like help with?<textarea name="notes" rows={4} /></label>
          <button type="submit">Request consultation</button>
          {requestSent && <p className={styles.successMessage} role="status">Request saved. The BNCC staff workspace has been updated.</p>}
        </form>
      </section>

      <footer className={styles.siteFooter}>
        <div><strong>BNCC INC</strong><small>CONSULTING</small></div>
        <p>Clear guidance. Documented progress. No empty promises.</p>
        <nav><a href="/portal">Client portal</a><a href="/admin">Staff workspace</a></nav>
      </footer>
    </div>
  );
}
