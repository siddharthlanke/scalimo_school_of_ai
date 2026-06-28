"use client";

import React, { useState, useEffect } from "react";
import styles from "./page.module.css";

export default function Home() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [step, setStep] = useState(1);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    track: "accelerator",
    experience: "beginner"
  });

  // Theme initialization & persistence
  useEffect(() => {
    const saved = localStorage.getItem("scalmai-theme") as "dark" | "light" | null;
    const preferred = saved || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    setTheme(preferred);
    document.documentElement.setAttribute("data-theme", preferred);
  }, []);

  const toggleTheme = () => {
    const next = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("scalmai-theme", next);
  };

  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isModalOpen]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleNextStep = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 3) {
      setStep((prev) => prev + 1);
    }
  };

  const handleResetModal = () => {
    setIsModalOpen(false);
    setTimeout(() => {
      setStep(1);
      setFormData({
        name: "",
        email: "",
        track: "accelerator",
        experience: "beginner"
      });
    }, 300);
  };

  return (
    <div style={{ position: "relative" }}>
      {/* Header */}
      <header className={styles.header}>
        <a href="#" className={styles.logo}>
          ScalmAI <span className={styles.logoDot}></span>
        </a>
        <nav className={styles.nav}>
          <a href="#problem" className={styles.navLink}>The Problem</a>
          <a href="#tracks" className={styles.navLink}>Academy Tracks</a>
          <a href="#community" className={styles.navLink}>Ecosystem</a>
          <a href="#pricing" className={styles.navLink}>Tuition & Seats</a>
        </nav>
        <div className={styles.headerActions}>
          <button onClick={toggleTheme} className={styles.themeToggle} aria-label="Toggle theme">
            {theme === "dark" ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/>
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
              </svg>
            )}
          </button>
          <button onClick={() => setIsModalOpen(true)} className={styles.btnPrimary} style={{ padding: "0.55rem 1.3rem", fontSize: "0.82rem" }}>
            Apply Now
          </button>
        </div>
      </header>

      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.container}>
          <div className={styles.heroTag}>
            <span className={styles.heroTagPulse}></span>
            Admissions open for Cohort III · July 2026
          </div>
          <h1 className={styles.heroTitle}>
            Traditional Education Left You Behind.{" "}
            <span style={{ background: "var(--gradient-brand)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>
              AI Will Not.
            </span>
          </h1>
          <p className={styles.heroSubtitle}>
            ScalmAI Academy is the premier training ground for real-world AI engineering, low-code automation, and agency operations. Join our intensive weekend boot camps or monthly acceleration cohorts.
          </p>
          <div className={styles.heroCtas}>
            <button onClick={() => setIsModalOpen(true)} className={styles.btnPrimary}>
              Apply for Admission
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
            </button>
            <a href="#tracks" className={styles.btnSecondary}>
              Compare Tracks
            </a>
          </div>

          {/* Dashboard Visual */}
          <div className={styles.heroVisualContainer}>
            <div className={styles.glowBlob}></div>
            <div className={styles.dashboardFrame}>
              <div className={styles.dashboardHeader}>
                <div className={styles.dots}>
                  <div className={styles.dot}></div>
                  <div className={styles.dot}></div>
                  <div className={styles.dot}></div>
                </div>
                <div className={styles.dashboardTab}>
                  ScalmAI Hub v2.1
                </div>
              </div>
              <div className={styles.videoPlaceholder} onClick={() => setIsModalOpen(true)}>
                <div className={styles.playBtn}>
                  <svg width="22" height="22" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" fill="white"/></svg>
                </div>
                <h3 className={styles.videoTitle}>Watch the ScalmAI Trailer</h3>
                <p className={styles.videoDesc}>Take an interactive walk inside the curriculum and community (3:45)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Problem */}
      <section id="problem" className={styles.section}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>The Shift</span>
            <h2 className={styles.sectionTitle}>The College System is Obsolete</h2>
            <p className={styles.sectionSubtitle}>
              Traditional degree programs take four years, cost thousands, and teach outdated theory. ScalmAI Academy keeps pace with the daily updates of generative tech.
            </p>
          </div>

          <div className={styles.compareGrid}>
            <div className={`${styles.compareCard} ${styles.compareCardObsolescent}`}>
              <h3 className={styles.compareCardTitle} style={{ color: "#f87171" }}>4-Year Universities</h3>
              <ul className={styles.compareList}>
                <li className={styles.compareItem}>
                  <span className={styles.compareIconBad}>✕</span>
                  <div className={styles.compareItemText}>
                    <strong>$100,000+ Average Cost:</strong>
                    <p className={styles.compareItemTextMuted}>Loads you with high-interest student debt before your first job.</p>
                  </div>
                </li>
                <li className={styles.compareItem}>
                  <span className={styles.compareIconBad}>✕</span>
                  <div className={styles.compareItemText}>
                    <strong>Outdated Textbooks:</strong>
                    <p className={styles.compareItemTextMuted}>Curriculums take 18-24 months to get approved. Obsolete on arrival.</p>
                  </div>
                </li>
                <li className={styles.compareItem}>
                  <span className={styles.compareIconBad}>✕</span>
                  <div className={styles.compareItemText}>
                    <strong>Passive Lectures:</strong>
                    <p className={styles.compareItemTextMuted}>Memorizing algorithms that LLMs can solve in milliseconds.</p>
                  </div>
                </li>
              </ul>
            </div>

            <div className={`${styles.compareCard} ${styles.compareCardScalmAI}`}>
              <h3 className={styles.compareCardTitle} style={{ color: "var(--accent-cyan)" }}>ScalmAI Academy</h3>
              <ul className={styles.compareList}>
                <li className={styles.compareItem}>
                  <span className={styles.compareIconGood}>✓</span>
                  <div className={styles.compareItemText}>
                    <strong>Fraction of the Price:</strong>
                    <p className={styles.compareItemTextMuted}>Affordable tuition structure with zero long-term financial lock-in.</p>
                  </div>
                </li>
                <li className={styles.compareItem}>
                  <span className={styles.compareIconGood}>✓</span>
                  <div className={styles.compareItemText}>
                    <strong>Weekly Updates:</strong>
                    <p className={styles.compareItemTextMuted}>Curriculums adjusted weekly as new models, frameworks, and APIs launch.</p>
                  </div>
                </li>
                <li className={styles.compareItem}>
                  <span className={styles.compareIconGood}>✓</span>
                  <div className={styles.compareItemText}>
                    <strong>Practical Delivery:</strong>
                    <p className={styles.compareItemTextMuted}>Codebases, client contract templates, and automation blueprints you can deploy immediately.</p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Curriculum / Tracks */}
      <section id="tracks" className={styles.curriculumSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>The Paths</span>
            <h2 className={styles.sectionTitle}>Two Learning Paths</h2>
            <p className={styles.sectionSubtitle}>
              Whether you want a rapid weekend sprint to master the basics, or a comprehensive monthly cohort to build an entire system, we have you covered.
            </p>
          </div>

          <div className={styles.curriculumGrid}>
            <div className={styles.curriculumCard}>
              <span className={styles.curriculumTag} style={{ color: "var(--accent)" }}>TRACK 01 // CRASH COURSE</span>
              <h3 className={styles.curriculumTitle}>Weekend AI Boot Camp</h3>
              <p className={styles.curriculumDesc}>
                A fast-paced, high-intensity weekend course to kickstart your knowledge. Master the core automation platforms and build your first live agent system.
              </p>
              <div style={{ display: "flex", gap: "1rem", marginBottom: "1.25rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
                <span>📅 <strong>Saturday & Sunday</strong></span>
                <span>⏱️ <strong>3 Hours Per Day (6 Total)</strong></span>
              </div>
              <ul className={styles.curriculumTopicList}>
                <li className={styles.curriculumTopic}><span className={styles.bulletDot}></span> Introduction to LLM System Prompting & APIs</li>
                <li className={styles.curriculumTopic}><span className={styles.bulletDot}></span> Make.com & Zapier Automation Workflows</li>
                <li className={styles.curriculumTopic}><span className={styles.bulletDot}></span> Building conversational Voicebots in Voiceflow</li>
              </ul>
            </div>

            <div className={styles.curriculumCard}>
              <span className={styles.curriculumTag} style={{ color: "var(--accent-cyan)" }}>TRACK 02 // COMPREHENSIVE</span>
              <h3 className={styles.curriculumTitle}>Monthly Systems Accelerator</h3>
              <p className={styles.curriculumDesc}>
                Our signature cohort program. Build out complex RAG agent systems, launch your agency or project, and learn outbound acquisition strategies.
              </p>
              <div style={{ display: "flex", gap: "1rem", marginBottom: "1.25rem", fontSize: "0.78rem", color: "var(--text-muted)" }}>
                <span>📅 <strong>4 Consecutive Weekends</strong></span>
                <span>⏱️ <strong>3 Hours Per Day (24 Total)</strong></span>
              </div>
              <ul className={styles.curriculumTopicList}>
                <li className={styles.curriculumTopic}><span className={styles.bulletDot}></span> Advanced Agent Architectures (LangChain, AutoGen)</li>
                <li className={styles.curriculumTopic}><span className={styles.bulletDot}></span> Vector Databases (Pinecone, Chroma, pgvector)</li>
                <li className={styles.curriculumTopic}><span className={styles.bulletDot}></span> AI Automation Agency (AAA) Operations & Sales</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem */}
      <section id="community" className={styles.communitySection}>
        <div className={styles.container}>
          <div className={styles.splitLayout}>
            <div className={styles.ecoText}>
              <span className={styles.sectionTag}>The Ecosystem</span>
              <h2 className={styles.sectionTitle} style={{ textAlign: "left" }}>Learn in Cohorts. Dominate Together.</h2>
              <p className={styles.sectionSubtitle} style={{ marginBottom: "1.75rem" }}>
                Education without community is sterile. ScalmAI integrates a high-value community structure where students share blueprints, collaborate on client work, and compete on the leaderboard.
              </p>
              <ul className={styles.compareList} style={{ marginBottom: "2rem" }}>
                <li className={styles.compareItem}>
                  <span className={styles.compareIconGood} style={{ color: "var(--accent)" }}>•</span>
                  <div className={styles.compareItemText}>
                    <strong>Weekly Live Coaching:</strong> Direct Q&A calls with AI engineers.
                  </div>
                </li>
                <li className={styles.compareItem}>
                  <span className={styles.compareIconGood} style={{ color: "var(--accent)" }}>•</span>
                  <div className={styles.compareItemText}>
                    <strong>Blueprint Sharing:</strong> Copy-paste tested flows, nodes, and scripts.
                  </div>
                </li>
                <li className={styles.compareItem}>
                  <span className={styles.compareIconGood} style={{ color: "var(--accent)" }}>•</span>
                  <div className={styles.compareItemText}>
                    <strong>Monthly Hackathons:</strong> Compete in teams to build AI solutions for cash prizes.
                  </div>
                </li>
              </ul>
              <button onClick={() => setIsModalOpen(true)} className={styles.btnPrimary}>
                Apply to the Guild
              </button>
            </div>

            {/* Leaderboard */}
            <div className={styles.ecoVisual}>
              <div className={styles.leaderboardCard}>
                <h3 className={styles.leaderboardTitle}>
                  Top Members (This Month)
                  <span className={styles.activeBadge}>
                    <span className={styles.activeDot}></span>
                    142 Active Now
                  </span>
                </h3>
                <div className={styles.leaderboardList}>
                  <div className={styles.leaderboardRow}>
                    <div className={styles.studentInfo}>
                      <span className={`${styles.rankNumber} ${styles.gold}`}>1st</span>
                      <div className={styles.studentAvatar} style={{ background: "linear-gradient(135deg, #fbbf24 0%, #d97706 100%)" }}>KK</div>
                      <div>
                        <div className={styles.studentName}>Karthik K.</div>
                        <div style={{ fontSize: "0.72rem", color: "var(--text-dim)" }}>AI Agent Specialist</div>
                      </div>
                    </div>
                    <span className={styles.studentXP}>14,820 XP</span>
                  </div>

                  <div className={styles.leaderboardRow}>
                    <div className={styles.studentInfo}>
                      <span className={`${styles.rankNumber} ${styles.silver}`}>2nd</span>
                      <div className={styles.studentAvatar} style={{ background: "linear-gradient(135deg, #94a3b8 0%, #475569 100%)" }}>SL</div>
                      <div>
                        <div className={styles.studentName}>Sarah L.</div>
                        <div style={{ fontSize: "0.72rem", color: "var(--text-dim)" }}>AAA Owner (6 Clients)</div>
                      </div>
                    </div>
                    <span className={styles.studentXP}>12,450 XP</span>
                  </div>

                  <div className={styles.leaderboardRow}>
                    <div className={styles.studentInfo}>
                      <span className={`${styles.rankNumber} ${styles.bronze}`}>3rd</span>
                      <div className={styles.studentAvatar} style={{ background: "linear-gradient(135deg, #d97706 0%, #78350f 100%)" }}>MT</div>
                      <div>
                        <div className={styles.studentName}>Marcus T.</div>
                        <div style={{ fontSize: "0.72rem", color: "var(--text-dim)" }}>Python Developer</div>
                      </div>
                    </div>
                    <span className={styles.studentXP}>11,100 XP</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className={styles.testimonialsSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>The Results</span>
            <h2 className={styles.sectionTitle}>Real Students. Real Blueprints.</h2>
            <p className={styles.sectionSubtitle}>
              See what our graduates are saying about the impact of the ScalmAI curriculum on their career growth.
            </p>
          </div>

          <div className={styles.testimonialsGrid}>
            <div className={styles.testimonialCard}>
              <p className={styles.testimonialQuote}>
                &ldquo;Signed my first AAA client within 3 weeks. The Make.com automation blueprints alone saved me 50 hours of trial and error.&rdquo;
              </p>
              <div className={styles.testimonialAuthor}>
                <div className={styles.authorAvatar} style={{ color: "var(--accent)" }}>LK</div>
                <div>
                  <h4 className={styles.authorName}>Liam K.</h4>
                  <span className={styles.authorRole}>Agency Owner, Dublin</span>
                </div>
              </div>
            </div>

            <div className={styles.testimonialCard}>
              <p className={styles.testimonialQuote}>
                &ldquo;Universities teach code sorting algorithms. ScalmAI taught me how to construct vector databases and sell high-ticket agent systems to real companies.&rdquo;
              </p>
              <div className={styles.testimonialAuthor}>
                <div className={styles.authorAvatar} style={{ color: "var(--accent-cyan)" }}>SM</div>
                <div>
                  <h4 className={styles.authorName}>Sarah M.</h4>
                  <span className={styles.authorRole}>AI Engineer, Berlin</span>
                </div>
              </div>
            </div>

            <div className={styles.testimonialCard}>
              <p className={styles.testimonialQuote}>
                &ldquo;The weekly updates are invaluable. AI is moving too fast for standard courses. This is the only platform that keeps my engineering skills sharp.&rdquo;
              </p>
              <div className={styles.testimonialAuthor}>
                <div className={styles.authorAvatar} style={{ color: "var(--accent-bright)" }}>JT</div>
                <div>
                  <h4 className={styles.authorName}>James T.</h4>
                  <span className={styles.authorRole}>Freelance Architect, Austin</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className={styles.pricingSection}>
        <div className={styles.container}>
          <div className={styles.sectionHeader}>
            <span className={styles.sectionTag}>Admission Options</span>
            <h2 className={styles.sectionTitle}>Cohort Admission & Rates</h2>
            <p className={styles.sectionSubtitle}>
              Select your path. Both tracks feature live sessions, interactive build code, and verified blueprints.
            </p>
          </div>

          <div className={styles.pricingCardsGrid}>
            {/* Weekend Card */}
            <div className={styles.pricingCardMinimal}>
              <div style={{ padding: "2.5rem" }}>
                <span className={styles.curriculumTag} style={{ color: "var(--accent)", marginBottom: "0.75rem" }}>WEEKEND SPRINT</span>
                <h3 style={{ fontSize: "1.5rem", fontWeight: "700", marginTop: "0.4rem" }}>Weekend Boot Camp</h3>
                <div style={{ fontSize: "2.25rem", fontWeight: "900", margin: "1.25rem 0 0.35rem 0", fontFamily: "var(--font-display)" }}>
                  $299
                  <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: "400" }}>/one-time</span>
                </div>
                <p style={{ color: "var(--text-dim)", fontSize: "0.82rem", marginBottom: "1.5rem" }}>
                  Saturday & Sunday (6 Total Hours)
                </p>
                <ul className={styles.pricingList} style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: "1.5rem", marginBottom: "2rem" }}>
                  <li className={styles.pricingItem}>
                    <span className={styles.pricingCheck}>✓</span>
                    <span>6 Hours of Live Hands-on Training</span>
                  </li>
                  <li className={styles.pricingItem}>
                    <span className={styles.pricingCheck}>✓</span>
                    <span>Access to Weekend Cohort Channel</span>
                  </li>
                  <li className={styles.pricingItem}>
                    <span className={styles.pricingCheck}>✓</span>
                    <span>Make.com & Voiceflow starter templates</span>
                  </li>
                  <li className={styles.pricingItem}>
                    <span className={styles.pricingCheck}>✓</span>
                    <span>1-Week Post-Cohort Q&A Support</span>
                  </li>
                </ul>
                <button onClick={() => { setFormData(prev => ({...prev, track: "weekend"})); setIsModalOpen(true); }} className={styles.btnSecondary} style={{ width: "100%", padding: "0.85rem" }}>
                  Select Weekend Track
                </button>
              </div>
            </div>

            {/* Accelerator Card */}
            <div className={`${styles.pricingCardMinimal} ${styles.pricingCardFeatured}`}>
              <div style={{ padding: "2.5rem" }}>
                <span className={styles.curriculumTag} style={{ color: "var(--accent-cyan)", marginBottom: "0.75rem" }}>FULL ACCELERATION</span>
                <h3 style={{ fontSize: "1.5rem", fontWeight: "700", marginTop: "0.4rem" }}>Monthly Accelerator</h3>
                <div style={{ fontSize: "2.25rem", fontWeight: "900", margin: "1.25rem 0 0.35rem 0", fontFamily: "var(--font-display)" }}>
                  $997
                  <span style={{ fontSize: "0.85rem", color: "var(--text-muted)", fontWeight: "400" }}>/one-time</span>
                </div>
                <p style={{ color: "var(--text-dim)", fontSize: "0.82rem", marginBottom: "1.5rem" }}>
                  4 Weekends (24 Total Hours)
                </p>
                <ul className={styles.pricingList} style={{ borderTop: "1px solid var(--border-subtle)", paddingTop: "1.5rem", marginBottom: "2rem" }}>
                  <li className={styles.pricingItem}>
                    <span className={styles.pricingCheck}>✓</span>
                    <span>24 Hours Live Mentorship (4 Weekends)</span>
                  </li>
                  <li className={styles.pricingItem}>
                    <span className={styles.pricingCheck}>✓</span>
                    <span>Full Library of Custom Python/RAG Blueprints</span>
                  </li>
                  <li className={styles.pricingItem}>
                    <span className={styles.pricingCheck}>✓</span>
                    <span>Lifetime Access to active Skool Guild</span>
                  </li>
                  <li className={styles.pricingItem}>
                    <span className={styles.pricingCheck}>✓</span>
                    <span>Outbound Client Pitch Deck & Agency Templates</span>
                  </li>
                </ul>
                <button onClick={() => { setFormData(prev => ({...prev, track: "accelerator"})); setIsModalOpen(true); }} className={styles.btnPrimary} style={{ width: "100%", padding: "0.9rem" }}>
                  Select Accelerator
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.container}>
          <div className={styles.footerLogo}>
            ScalmAI <span className={styles.logoDot} style={{ display: "inline-block" }}></span>
          </div>
          <div className={styles.footerLinks}>
            <a href="#" className={styles.footerLink}>Terms of Service</a>
            <a href="#" className={styles.footerLink}>Privacy Policy</a>
            <a href="#" className={styles.footerLink}>Contact Admissions</a>
          </div>
          <p className={styles.footerText}>
            © 2026 ScalmAI Academy. All rights reserved. Practical tech education built by builders.
          </p>
        </div>
      </footer>

      {/* Modal */}
      {isModalOpen && (
        <div
          style={{
            position: "fixed", top: 0, left: 0, right: 0, bottom: 0,
            background: "var(--modal-overlay)", backdropFilter: "blur(10px)",
            WebkitBackdropFilter: "blur(10px)",
            zIndex: 2000, display: "flex", justifyContent: "center", alignItems: "center",
            padding: "1.5rem"
          }}
          onClick={handleResetModal}
        >
          <div
            style={{
              background: "var(--bg-surface-elevated)", border: "1px solid var(--border-light)",
              borderRadius: "var(--radius-lg)", padding: "2.5rem", maxWidth: "460px", width: "100%",
              boxShadow: "var(--shadow-soft)", position: "relative"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={handleResetModal}
              style={{
                position: "absolute", top: "1rem", right: "1rem",
                background: "transparent", border: "none", color: "var(--text-muted)",
                fontSize: "1.1rem", cursor: "pointer"
              }}
            >
              ✕
            </button>

            {step === 1 && (
              <form onSubmit={handleNextStep}>
                <h3 style={{ fontSize: "1.35rem", marginBottom: "0.4rem" }}>Apply for ScalmAI Academy</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginBottom: "1.5rem" }}>
                  Join a high-caliber network of AI builders. Tell us a bit about yourself to get started.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "1.5rem" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.78rem", fontWeight: "600", marginBottom: "0.35rem", color: "var(--text-muted)" }}>Full Name</label>
                    <input
                      type="text" name="name" required value={formData.name} onChange={handleInputChange} placeholder="Alex Carter"
                      style={{
                        width: "100%", background: "var(--input-bg)", border: "1px solid var(--border-subtle)",
                        borderRadius: "10px", padding: "0.75rem", color: "var(--input-color)", outline: "none", fontFamily: "var(--font-body)"
                      }}
                    />
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.78rem", fontWeight: "600", marginBottom: "0.35rem", color: "var(--text-muted)" }}>Email Address</label>
                    <input
                      type="email" name="email" required value={formData.email} onChange={handleInputChange} placeholder="alex@domain.com"
                      style={{
                        width: "100%", background: "var(--input-bg)", border: "1px solid var(--border-subtle)",
                        borderRadius: "10px", padding: "0.75rem", color: "var(--input-color)", outline: "none", fontFamily: "var(--font-body)"
                      }}
                    />
                  </div>
                </div>
                <button type="submit" className={styles.btnPrimary} style={{ width: "100%" }}>
                  Continue
                </button>
              </form>
            )}

            {step === 2 && (
              <form onSubmit={handleNextStep}>
                <h3 style={{ fontSize: "1.35rem", marginBottom: "0.4rem" }}>Select Your Path</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.85rem", marginBottom: "1.5rem" }}>
                  Choose your level of commitment and learning pace.
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: "1rem", marginBottom: "1.5rem" }}>
                  <div>
                    <label style={{ display: "block", fontSize: "0.78rem", fontWeight: "600", marginBottom: "0.35rem", color: "var(--text-muted)" }}>Select Track</label>
                    <select
                      name="track" value={formData.track} onChange={handleInputChange}
                      style={{
                        width: "100%", background: "var(--select-bg)", border: "1px solid var(--border-subtle)",
                        borderRadius: "10px", padding: "0.75rem", color: "var(--input-color)", outline: "none", fontFamily: "var(--font-body)"
                      }}
                    >
                      <option value="weekend">Weekend Boot Camp (Saturday & Sunday, 6 Hrs)</option>
                      <option value="accelerator">Monthly Systems Accelerator (4 Weekends, 24 Hrs)</option>
                    </select>
                  </div>
                  <div>
                    <label style={{ display: "block", fontSize: "0.78rem", fontWeight: "600", marginBottom: "0.35rem", color: "var(--text-muted)" }}>Development Experience</label>
                    <select
                      name="experience" value={formData.experience} onChange={handleInputChange}
                      style={{
                        width: "100%", background: "var(--select-bg)", border: "1px solid var(--border-subtle)",
                        borderRadius: "10px", padding: "0.75rem", color: "var(--input-color)", outline: "none", fontFamily: "var(--font-body)"
                      }}
                    >
                      <option value="beginner">None (Want to focus on low-code / business)</option>
                      <option value="intermediate">Intermediate (Know some Python / JavaScript)</option>
                      <option value="advanced">Advanced developer (Looking for agentic architectures)</option>
                    </select>
                  </div>
                </div>
                <button type="submit" className={styles.btnPrimary} style={{ width: "100%" }}>
                  Submit Application
                </button>
              </form>
            )}

            {step === 3 && (
              <div style={{ textAlign: "center", padding: "0.5rem 0" }}>
                <div style={{ fontSize: "2.5rem", marginBottom: "0.75rem" }}>🚀</div>
                <h3 style={{ fontSize: "1.35rem", marginBottom: "0.4rem" }}>Application Submitted!</h3>
                <p style={{ color: "var(--text-muted)", fontSize: "0.88rem", lineHeight: "1.6", marginBottom: "1.75rem" }}>
                  Thanks for applying, <strong>{formData.name}</strong>. Our admissions team is reviewing your profile to ensure you are a good fit for the <strong>{formData.track === "weekend" ? "Weekend Boot Camp" : "Monthly Systems Accelerator"}</strong>. We will reach out to <strong>{formData.email}</strong> in 24 hours.
                </p>
                <button onClick={handleResetModal} className={styles.btnSecondary} style={{ width: "100%" }}>
                  Return to Academy Page
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
