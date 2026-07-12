"use client";

import React, { useState, useEffect } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    track: "full",
    experience: "beginner",
  });

  // Lock body scroll when modal is open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isModalOpen]);

  // Generic input handler
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // Next step in modal
  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep(step + 1);
    }
  };

  // Reset & close modal
  const handleResetModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setStep(1);
      setFormData({ name: "", email: "", track: "full", experience: "beginner" });
    }, 300);
  };

  return (
    <>
      {/* ── Header ── */}
      <header className={styles.header}>
        <a href="#" className={styles.logo}>
          Scalimo Academy of AI
          <span className={styles.logoDot}></span>
        </a>
        <nav className={styles.nav}>
          <a href="#philosophy" className={styles.navLink}>Philosophy</a>
          <a href="#curriculum" className={styles.navLink}>Curriculum</a>
          <a href="#architects" className={styles.navLink}>Architects</a>
          <a href="#pricing" className={styles.navLink}>Pricing</a>
        </nav>
        <div className={styles.headerActions}>
          <button className={styles.mobileMenuBtn} onClick={() => setIsMobileMenuOpen(true)} aria-label="Menu">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
          </button>
          <button
            onClick={() => setIsModalOpen(true)}
            className={styles.btnPrimary}
            style={{ padding: "0.55rem 1.3rem", fontSize: "0.72rem" }}
          >
            Apply Now
          </button>
        </div>
      </header>

      {/* ── Mobile Menu Overlay ── */}
      {isMobileMenuOpen && (
        <div className={styles.mobileMenu} onClick={() => setIsMobileMenuOpen(false)}>
          <button
            onClick={() => setIsMobileMenuOpen(false)}
            style={{
              position: "absolute",
              top: "1.5rem",
              right: "1.5rem",
              background: "transparent",
              border: "none",
              color: "var(--foreground)",
              fontSize: "1.5rem",
              cursor: "pointer",
            }}
          >
            ✕
          </button>
          <a href="#philosophy" className={styles.mobileNavLink} onClick={() => setIsMobileMenuOpen(false)}>Philosophy</a>
          <a href="#curriculum" className={styles.mobileNavLink} onClick={() => setIsMobileMenuOpen(false)}>Curriculum</a>
          <a href="#architects" className={styles.mobileNavLink} onClick={() => setIsMobileMenuOpen(false)}>Architects</a>
          <a href="#pricing" className={styles.mobileNavLink} onClick={() => setIsMobileMenuOpen(false)}>Pricing</a>
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              setIsModalOpen(true);
            }}
            className={styles.btnPrimary}
            style={{ marginTop: "1rem" }}
          >
            Apply Now
          </button>
        </div>
      )}

      {/* ── Hero ── */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroTag}>
            <span className={styles.heroTagPulse}></span>
            OFFLINE BOOTCAMP · PUNE · 2026
          </div>
          <h1 className={styles.heroTitle}>
            Build &amp; Ship a Real AI App{" "}
            <span className={styles.heroHighlight}>in One Month.</span>
          </h1>
          <p className={styles.heroSubtitle}>
            Eight weekend classes. Zero to a live, deployed web + mobile app, with the skills that actually pay!
          </p>
          <div className={styles.heroCtas}>
            <button onClick={() => setIsModalOpen(true)} className={styles.btnPrimary}>
              Apply for Admission
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <a href="#curriculum" className={styles.btnSecondary}>View Curriculum</a>
          </div>
          <p
            style={{
              fontFamily: "var(--font-mono, monospace)",
              fontSize: "0.72rem",
              color: "var(--text-dim)",
              letterSpacing: "0.05em",
              marginTop: "-0.3rem",
              marginBottom: "1rem",
              position: "relative",
              zIndex: 1,
            }}
          >
            Strictly limited capacity per cohort.
          </p>

          <div className={styles.heroVisualContainer}>
            <div className={styles.glowBlob}></div>
            <div className={styles.dashboardFrame}>
              <div className={styles.dashboardHeader}>
                <div className={styles.dots}>
                  <div className={styles.dot}></div>
                  <div className={styles.dot}></div>
                  <div className={styles.dot}></div>
                </div>
                <div className={styles.dashboardTab}>The Scalimo Vision</div>
              </div>
              <div className={styles.videoPlaceholder}>
                <div className={styles.playBtn}>
                  <svg width="20" height="20" viewBox="0 0 24 24">
                    <path d="M8 5v14l11-7z" fill="#0f0e0c" />
                  </svg>
                </div>
                <h3 className={styles.videoTitle}>The Scalimo Vision</h3>
                <p className={styles.videoDesc}>Watch what we build and why it matters</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats Bar ── */}
      <div className={styles.statsBar}>
        <div className={styles.statItem}>
          <div className={styles.statLabel}>Format</div>
          <div className={styles.statValue}>Offline</div>
          <div className={styles.statDesc}>Weekends · Sat + Sun</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statLabel}>Per Class</div>
          <div className={styles.statValue}>3 Hours</div>
          <div className={styles.statDesc}>Hands-on every session</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statLabel}>Total</div>
          <div className={styles.statValue}>8 Classes</div>
          <div className={styles.statDesc}>One month</div>
        </div>
        <div className={styles.statItem}>
          <div className={styles.statLabel}>Outcome</div>
          <div className={styles.statValue}>A Live App</div>
          <div className={styles.statDesc}>Web + mobile, deployed</div>
        </div>
      </div>

      {/* ── Philosophy ── */}
      <section id="philosophy" className={styles.philosophySection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>The Philosophy</span>
            <h2 className={styles.sectionTitle}>The 10x Developer Advantage</h2>
          </div>
          <div className={styles.philosophyContent}>
            <p className={styles.philosophyLead}>
              The tech job market is crowded, but the rules have changed. The industry isn&apos;t replacing developers with AI — it is replacing developers who don&apos;t use AI with developers who do.
            </p>
            <p className={styles.philosophyText}>
              Companies do not want basic prompt typers, and they don&apos;t expect you to build a new ChatGPT from scratch. They want engineers who know how to effectively connect AI to their existing projects.
            </p>
            <p className={styles.philosophyText}>
              We teach you how to use powerful AI models, automation agents, MCP servers, RAG and developer tools to build production-grade software at lightning speed.
            </p>
          </div>
        </div>
      </section>

      {/* ── Cohort Profile ── */}
      <section className={styles.cohortSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>The Cohort</span>
            <h2 className={styles.sectionTitle}>The Cohort Profile</h2>
            <p className={styles.sectionSubtitle}>
              This program is designed for people who want an unfair advantage in the tech market.
            </p>
          </div>
          <div className={styles.cohortGrid}>
            <div className={styles.cohortCard}>
              <div className={styles.cohortIcon}>🎓</div>
              <h3 className={styles.cohortCardTitle}>Tech &amp; Engineering Students</h3>
              <p className={styles.cohortCardDesc}>
                Bypass outdated university classes and use AI to build a real-world portfolio that tech recruiters cannot ignore.
              </p>
            </div>
            <div className={styles.cohortCard}>
              <div className={styles.cohortIcon}>🔄</div>
              <h3 className={styles.cohortCardTitle}>Career Transitioners</h3>
              <p className={styles.cohortCardDesc}>
                IT professionals, junior developers, and job-seekers learning to use AI to code faster and pivot into higher-paying roles.
              </p>
            </div>
            <div className={styles.cohortCard}>
              <div className={styles.cohortIcon}>🚀</div>
              <h3 className={styles.cohortCardTitle}>The Visionaries</h3>
              <p className={styles.cohortCardDesc}>
                Technical founders, product managers, and freelancers using AI to build their own software products and startups efficiently.
              </p>
            </div>
          </div>
          <p className={styles.cohortFooter}>
            Your current degree or job title does not matter. Your drive to build is what secures your seat.
          </p>
        </div>
      </section>

      {/* ── Environment ── */}
      <section className={styles.environmentSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>The Environment</span>
            <h2 className={styles.sectionTitle}>The Scalimo Environment</h2>
            <p className={styles.sectionSubtitle}>
              This is not a recorded online course that you watch alone. Scalimo Academy of AI operates as an intensive, physical engineering hub in Pune.
            </p>
          </div>
          <div className={styles.envGrid}>
            <div className={styles.envFeature}>
              <h4 className={styles.envFeatureTitle}>
                <span className={styles.envIcon}>📂</span>
                The Portfolio Advantage
              </h4>
              <p className={styles.envFeatureDesc}>
                You will leave this program with complex software projects built by you using advanced AI, giving you undeniable proof of your skills.
              </p>
            </div>
            <div className={styles.envFeature}>
              <h4 className={styles.envFeatureTitle}>
                <span className={styles.envIcon}>⚡</span>
                Instant Help
              </h4>
              <p className={styles.envFeatureDesc}>
                When your code breaks, you don&apos;t wait days for an email reply. You debug it live in the room alongside active engineers.
              </p>
            </div>
            <div className={styles.envFeature}>
              <h4 className={styles.envFeatureTitle}>
                <span className={styles.envIcon}>🤝</span>
                The Network
              </h4>
              <p className={styles.envFeatureDesc}>
                You will be sitting next to the most ambitious developers and future tech founders in the city.
              </p>
            </div>
            <div className={styles.envFeature}>
              <h4 className={styles.envFeatureTitle}>
                <span className={styles.envIcon}>⏱️</span>
                Pacing
              </h4>
              <p className={styles.envFeatureDesc}>
                3 hours of high-intensity, structured building every weekend. Saturday + Sunday.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Curriculum ── */}
      <section id="curriculum" className={styles.curriculumSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>Core Curriculum · 8 Classes</span>
            <h2 className={styles.sectionTitle}>What You Will Build</h2>
            <p className={styles.sectionSubtitle}>
              From your first prompt to a live, deployed app — every class ends with something real.
            </p>
          </div>

          <div className={styles.curriculumHighlights}>
            <div className={styles.classCard}>
              <span className={styles.classNumber}>01</span>
              <div className={styles.classInfo}>
                <h3 className={styles.classTitle}>AI Landscape + Advanced Prompting</h3>
                <p className={styles.classDesc}>
                  How LLMs work under the hood. Deep prompt engineering: system prompts, few-shot, chain-of-thought.
                </p>
                <div className={styles.classBuild}>
                  <span className={styles.buildTag}>Live</span>
                  Build your own custom AI assistant with a tuned system prompt.
                </div>
              </div>
            </div>

            <div className={styles.classCard}>
              <span className={styles.classNumber}>04</span>
              <div className={styles.classInfo}>
                <h3 className={styles.classTitle}>APIs + AI Integration + RAG</h3>
                <p className={styles.classDesc}>
                  REST APIs, OpenAI / Claude API integration, plus RAG — a chatbot on your own data. The highest-demand skill of 2026.
                </p>
                <div className={styles.classBuild}>
                  <span className={styles.buildTag}>Live</span>
                  Add an AI feature plus a RAG chatbot on your own PDF.
                </div>
              </div>
            </div>

            <div className={styles.classCard}>
              <span className={styles.classNumber}>05</span>
              <div className={styles.classInfo}>
                <h3 className={styles.classTitle}>MCP + AI Agents</h3>
                <p className={styles.classDesc}>
                  Model Context Protocol — connecting LLMs to tools and data. AI agents, tool-calling, function calling.
                </p>
                <div className={styles.classBuild}>
                  <span className={styles.buildTag}>Live</span>
                  A simple MCP server / agent that performs a real task.
                </div>
              </div>
            </div>

            <div className={styles.classCard}>
              <span className={styles.classNumber}>08</span>
              <div className={styles.classInfo}>
                <h3 className={styles.classTitle}>Product, Monetization + Demo Day</h3>
                <p className={styles.classDesc}>
                  Landing page, payments, analytics. How to make money via freelancing and selling your own SaaS.
                </p>
                <div className={styles.classBuild}>
                  <span className={styles.buildTag}>Live</span>
                  Demo Day: each student presents their deployed app.
                </div>
              </div>
            </div>
          </div>

          <div style={{ textAlign: "center", marginTop: "3.5rem" }}>
            <button
              onClick={() => setIsModalOpen(true)}
              className={styles.btnPrimary}
              style={{ padding: "0.95rem 2.2rem", fontSize: "0.92rem", borderRadius: "10px" }}
            >
              Apply to Understand the Full Curriculum
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ marginLeft: "0.5rem" }}>
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </button>
            <p style={{ fontSize: "0.85rem", color: "var(--text-dim)", marginTop: "0.85rem" }}>
              Core modules shown above. Apply for admission or book the weekend taster to explore your complete 8-class learning path.
            </p>
          </div>
        </div>
      </section>

      {/* ── Architects ── */}
      <section id="architects" className={styles.architectsSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>The Architects</span>
            <h2 className={styles.sectionTitle}>We Build the Systems We Teach</h2>
          </div>
          <div className={styles.architectsGrid}>
            <div className={styles.architectCard}>
              <div className={styles.architectAvatar}>PK</div>
              <h3 className={styles.architectName}>Prince Kumar</h3>
              <div className={styles.architectRole}>Systems Architect &amp; Lead Strategist</div>
              <p className={styles.architectBio}>
                Technology entrepreneur focusing on digital transformation and business execution. Specializes in turning complex technology into clear, actionable steps — helping you utilize AI to dramatically scale your engineering output.
              </p>
            </div>
            <div className={styles.architectCard}>
              <div className={styles.architectAvatar}>KS</div>
              <h3 className={styles.architectName}>Krishna Sahani</h3>
              <div className={styles.architectRole}>AI Researcher &amp; Product Lead</div>
              <p className={styles.architectBio}>
                Five years of experience building and launching real-world intelligent systems. Takes advanced AI concepts and turns them into hands-on coding practices that you can use immediately in your projects.
              </p>
            </div>
            <div className={styles.architectCard}>
              <div className={styles.architectAvatar}>SL</div>
              <h3 className={styles.architectName}>Siddharth Lanke</h3>
              <div className={styles.architectRole}>AI Engineer &amp; Master Trainer</div>
              <p className={styles.architectBio}>
                UK-trained data scientist with an MSc from the University of Manchester. Built machine learning pipelines for UK tech firms before mastering technical training. Provides the bridge between global AI standards and your rapid skill development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Pricing ── */}
      <section id="pricing" className={styles.pricingSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>The Investment</span>
            <h2 className={styles.sectionTitle}>The Financial Commitment</h2>
            <p className={styles.sectionSubtitle}>
              This program is an investment in your technical career. Pricing reflects the depth of the curriculum and the exclusivity of the physical classroom.
            </p>
          </div>
          <div className={styles.pricingCardsGrid}>
            <div className={styles.pricingCard}>
              <span className={styles.pricingTag}>Weekend</span>
              <h3 style={{ fontFamily: "var(--font-display, serif)", fontSize: "1.35rem", fontWeight: 700, marginTop: "0.25rem" }}>
                The Weekend Taster
              </h3>
              <div className={styles.pricingAmount}>
                ₹2,999
                <span className={styles.pricingPeriod}> /one-time</span>
              </div>
              <p className={styles.pricingDesc}>2 days · try before the full run</p>
              <ul className={styles.pricingList}>
                <li className={styles.pricingItem}>
                  <span className={styles.pricingCheck}>✓</span>
                  <span>2 Days of Live Hands-on Training</span>
                </li>
                <li className={styles.pricingItem}>
                  <span className={styles.pricingCheck}>✓</span>
                  <span>Taste the Full Curriculum</span>
                </li>
                <li className={styles.pricingItem}>
                  <span className={styles.pricingCheck}>✓</span>
                  <span>Build Your First AI Project</span>
                </li>
              </ul>
              <button
                onClick={() => {
                  setFormData((prev) => ({ ...prev, track: "weekend" }));
                  setIsModalOpen(true);
                }}
                className={styles.btnSecondary}
                style={{ width: "100%", padding: "0.8rem" }}
              >
                Book Weekend
              </button>
            </div>

            <div className={`${styles.pricingCard} ${styles.pricingCardFeatured}`}>
              <span className={styles.pricingTag}>Full Month</span>
              <h3 style={{ fontFamily: "var(--font-display, serif)", fontSize: "1.35rem", fontWeight: 700, marginTop: "0.25rem" }}>
                The Complete Journey
              </h3>
              <div className={styles.pricingAmount}>
                ₹9,999
                <span className={styles.pricingPeriod}> /one-time</span>
              </div>
              <p className={styles.pricingDesc}>All 8 classes · complete journey</p>
              <ul className={styles.pricingList}>
                <li className={styles.pricingItem}>
                  <span className={styles.pricingCheck}>✓</span>
                  <span>All 8 Weekend Classes</span>
                </li>
                <li className={styles.pricingItem}>
                  <span className={styles.pricingCheck}>✓</span>
                  <span>Complete Web + Mobile App</span>
                </li>
                <li className={styles.pricingItem}>
                  <span className={styles.pricingCheck}>✓</span>
                  <span>RAG, MCP, Agents — Full Stack AI</span>
                </li>
                <li className={styles.pricingItem}>
                  <span className={styles.pricingCheck}>✓</span>
                  <span>Demo Day Presentation</span>
                </li>
              </ul>
              <button
                onClick={() => {
                  setFormData((prev) => ({ ...prev, track: "full" }));
                  setIsModalOpen(true);
                }}
                className={styles.btnPrimary}
                style={{ width: "100%", padding: "0.85rem" }}
              >
                Join the Cohort
              </button>
            </div>
          </div>
          <p className={styles.bundleNote}>₹12k value for just ₹9,999. Bundle discount built in.</p>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={styles.ctaSection}>
        <div className={styles.container}>
          <h2 className={styles.ctaTitle}>The Next Step</h2>
          <p className={styles.ctaSubtitle}>
            Learning to build software using advanced AI is the most important career move of this decade. We maintain strict intake standards to ensure the quality of our cohorts remains high.
          </p>
          <button onClick={() => setIsModalOpen(true)} className={styles.btnPrimary}>
            Submit Application
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerLogo}>Scalimo Academy of AI</div>
          <p className={styles.footerText}>Pune, Maharashtra · Build The Future</p>
        </div>
      </footer>

      {/* ── Modal ── */}
      {isModalOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            background: "var(--modal-overlay)",
            backdropFilter: "blur(10px)",
            zIndex: 2000,
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            padding: "1.5rem",
          }}
          onClick={handleResetModal}
        >
          <div
            style={{
              background: "var(--bg-surface-elevated)",
              border: "1px solid var(--border-light)",
              borderRadius: "var(--radius-lg)",
              padding: "2.5rem",
              maxWidth: "460px",
              width: "100%",
              boxShadow: "var(--shadow-soft)",
              position: "relative",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={handleResetModal}
              style={{
                position: "absolute",
                top: "1rem",
                right: "1.25rem",
                background: "transparent",
                border: "none",
                color: "var(--text-muted)",
                fontSize: "1.25rem",
                cursor: "pointer",
              }}
            >
              ✕
            </button>

            {/* Step 1 */}
            {step === 1 && (
              <form onSubmit={handleNextStep}>
                <h3 style={{ fontSize: "1.35rem", marginBottom: "0.25rem" }}>Apply for Scalimo Academy</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginBottom: "1.5rem" }}>
                  Join a focused cohort of builders. Tell us about yourself to get started.
                </p>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  placeholder="Your Name"
                  style={{
                    width: "100%",
                    background: "var(--input-bg)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "10px",
                    padding: "0.75rem",
                    color: "var(--input-color)",
                    outline: "none",
                    fontFamily: "var(--font-body, sans-serif)",
                    marginBottom: "0.75rem",
                    boxSizing: "border-box",
                  }}
                />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                  placeholder="your@email.com"
                  style={{
                    width: "100%",
                    background: "var(--input-bg)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "10px",
                    padding: "0.75rem",
                    color: "var(--input-color)",
                    outline: "none",
                    fontFamily: "var(--font-body, sans-serif)",
                    marginBottom: "1rem",
                    boxSizing: "border-box",
                  }}
                />
                <button type="submit" className={styles.btnPrimary} style={{ width: "100%" }}>
                  Continue
                </button>
              </form>
            )}

            {/* Step 2 */}
            {step === 2 && (
              <form onSubmit={handleNextStep}>
                <h3 style={{ fontSize: "1.35rem", marginBottom: "0.25rem" }}>Select Your Track</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginBottom: "1.5rem" }}>
                  Choose your level of commitment.
                </p>
                <select
                  name="track"
                  value={formData.track}
                  onChange={handleInputChange}
                  style={{
                    width: "100%",
                    background: "var(--select-bg)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "10px",
                    padding: "0.75rem",
                    color: "var(--input-color)",
                    outline: "none",
                    fontFamily: "var(--font-body, sans-serif)",
                    marginBottom: "0.75rem",
                    boxSizing: "border-box",
                  }}
                >
                  <option value="weekend">Weekend Taster (2 Days, ₹2,999)</option>
                  <option value="full">Full Month — 8 Classes (₹9,999)</option>
                </select>
                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  style={{
                    width: "100%",
                    background: "var(--select-bg)",
                    border: "1px solid var(--border-subtle)",
                    borderRadius: "10px",
                    padding: "0.75rem",
                    color: "var(--input-color)",
                    outline: "none",
                    fontFamily: "var(--font-body, sans-serif)",
                    marginBottom: "1rem",
                    boxSizing: "border-box",
                  }}
                >
                  <option value="beginner">Beginner (no coding experience)</option>
                  <option value="intermediate">Intermediate (some coding experience)</option>
                  <option value="advanced">Advanced (building software already)</option>
                </select>
                <button type="submit" className={styles.btnPrimary} style={{ width: "100%" }}>
                  Submit Application
                </button>
              </form>
            )}

            {/* Step 3 — Success */}
            {step === 3 && (
              <div style={{ textAlign: "center", padding: "0.5rem 0" }}>
                <div style={{ fontSize: "2.5rem" }}>🎯</div>
                <h3 style={{ fontSize: "1.35rem", marginTop: "0.5rem" }}>Application Submitted!</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", margin: "1rem 0 1.5rem" }}>
                  Thanks for applying, <strong>{formData.name}</strong>. We&apos;ll reach out to{" "}
                  <strong>{formData.email}</strong> in 24 hours to confirm your seat in the{" "}
                  <strong>{formData.track === "weekend" ? "Weekend Taster" : "Full Month Cohort"}</strong>.
                </p>
                <button onClick={handleResetModal} className={styles.btnSecondary} style={{ width: "100%" }}>
                  Return to Academy Page
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
