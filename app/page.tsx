'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useTheme } from './components/ThemeProvider';
import { StarField } from './components/StarField';
import { PROJECTS, ACHIEVEMENTS, INTERVIEWS, SOCIALS, NAV_LINKS, SKILL_CATEGORIES } from './data';

/* ------------------------------------------------------------------ */
/*  Framer-motion variants                                             */
/* ------------------------------------------------------------------ */

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.6, ease: 'easeOut' as const },
  }),
};

const stagger = {
  visible: { transition: { staggerChildren: 0.1 } },
};

/* ------------------------------------------------------------------ */
/*  YouTube Video Card (with inline embed on click)                   */
/* ------------------------------------------------------------------ */

function YouTubeCard({
  youtubeId,
  startTime,
  title,
  outlet,
  desc,
  index,
}: {
  youtubeId: string;
  startTime: number;
  title: string;
  outlet: string;
  desc: string;
  index: number;
}) {
  const [playing, setPlaying] = useState(false);

  return (
    <motion.div
      custom={index}
      variants={fadeUp}
      className="bg-[var(--color-card-bg)] rounded-2xl overflow-hidden border border-[var(--color-border)] hover:border-[var(--color-accent)]/30 hover:shadow-xl transition-all duration-300 group"
    >
      {/* Thumbnail / player */}
      <div className="relative w-full aspect-video bg-black cursor-pointer" onClick={() => setPlaying(true)}>
        {playing ? (
          <iframe
            src={`https://www.youtube.com/embed/${youtubeId}?autoplay=1&start=${startTime}&rel=0`}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
            className="absolute inset-0 w-full h-full"
          />
        ) : (
          <>
            <Image
              src={`https://img.youtube.com/vi/${youtubeId}/hqdefault.jpg`}
              alt={title}
              fill
              className="object-cover"
              unoptimized
            />
            {/* Play button overlay */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/30 group-hover:bg-black/40 transition-colors">
              <div className="w-16 h-16 bg-[var(--color-accent)] rounded-full flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                <svg className="w-7 h-7 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8 5v14l11-7z" />
                </svg>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Card text */}
      <div className="p-6">
        <div className="text-xs font-semibold uppercase tracking-widest text-[var(--color-muted)] mb-2">
          {outlet}
        </div>
        <h3 className="text-lg font-bold text-[var(--color-foreground)] mb-2 group-hover:text-[var(--color-accent)] transition-colors">
          {title}
        </h3>
        <p className="text-sm text-[var(--color-muted)]">{desc}</p>
      </div>
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/*  Main Component                                                     */
/* ------------------------------------------------------------------ */

export default function Home() {
  const { theme, toggleTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Contact form state
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState<{ loading: boolean; success?: boolean; error?: string }>({ loading: false });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormStatus({ loading: true, error: undefined, success: undefined });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormStatus({ loading: false, error: data.error || 'Failed to send message.' });
      } else {
        setFormStatus({ loading: false, success: true });
        setFormData({ name: '', email: '', message: '' });
      }
    } catch {
      setFormStatus({ loading: false, error: 'Network error. Please try again.' });
    }
  };

  return (
    <>
      {/* Star field — full-page background (dark mode only) */}
      <StarField />

      {/* ═══════════════════════  HEADER  ═══════════════════════ */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
          ? 'bg-[var(--color-background)]/90 backdrop-blur-md shadow-[0_1px_0_0_var(--color-border)]'
          : 'bg-transparent'
          }`}
      >
        <div className="max-w-[1200px] mx-auto px-6 lg:px-10 flex justify-between items-center h-16">
          {/* Logo */}
          <a href="#home" className="text-lg font-bold tracking-tight text-[var(--color-foreground)]">
            A<span className="text-[var(--color-accent)]">.</span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-8 text-[13px] font-medium uppercase tracking-widest text-[var(--color-muted)]">
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="hover:text-[var(--color-accent)] transition-colors duration-200"
              >
                {l.label}
              </a>
            ))}

            {/* Resume button */}
            <a
              href="/Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-1.5 rounded-full border border-[var(--color-accent)] text-[var(--color-accent)] text-xs font-semibold tracking-wider hover:bg-[var(--color-accent)] hover:text-white transition-all duration-200"
            >
              Resume
            </a>

            {/* Dark mode toggle */}
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="ml-1 w-9 h-9 rounded-full border border-[var(--color-border)] flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)]/30 transition-all duration-200"
            >
              {theme === 'dark' ? (
                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="5" />
                  <path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
              ) : (
                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>
          </nav>

          {/* Mobile: theme toggle + hamburger */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={toggleTheme}
              aria-label="Toggle dark mode"
              className="w-9 h-9 rounded-full border border-[var(--color-border)] flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-accent)] transition-all"
            >
              {theme === 'dark' ? (
                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="5" />
                  <path d="M12 1v2m0 18v2M4.22 4.22l1.42 1.42m12.72 12.72l1.42 1.42M1 12h2m18 0h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
              ) : (
                <svg className="w-[18px] h-[18px]" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            <button
              className="flex flex-col gap-[5px] p-2"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle menu"
            >
              <span className={`block w-5 h-[2px] bg-[var(--color-foreground)] transition-all ${mobileMenuOpen ? 'rotate-45 translate-y-[7px]' : ''}`} />
              <span className={`block w-5 h-[2px] bg-[var(--color-foreground)] transition-all ${mobileMenuOpen ? 'opacity-0' : ''}`} />
              <span className={`block w-5 h-[2px] bg-[var(--color-foreground)] transition-all ${mobileMenuOpen ? '-rotate-45 -translate-y-[7px]' : ''}`} />
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-[var(--color-background)] border-t border-[var(--color-border)] px-6 py-6 flex flex-col gap-4 text-sm font-medium uppercase tracking-widest text-[var(--color-muted)]"
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="hover:text-[var(--color-accent)] transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {l.label}
              </a>
            ))}
            <a
              href="/Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[var(--color-accent)] font-bold transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              Download Resume (PDF)
            </a>
          </motion.nav>
        )}
      </header>

      <main className="relative z-10">
        {/* ═══════════════════════  HERO  ═══════════════════════ */}
        <section id="home" className="pt-28 pb-20 md:pt-36 md:pb-28 px-6 lg:px-10">
          <div className="max-w-[1200px] mx-auto grid md:grid-cols-[1fr_auto] gap-12 items-center">
            {/* Text */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={stagger}
              className="max-w-[650px]"
            >
              <motion.h1
                custom={0}
                variants={fadeUp}
                className="text-[2.2rem] md:text-[3.2rem] leading-[1.15] font-extrabold text-[var(--color-foreground)] mb-6"
              >
                I&apos;m Abdurahman, an{' '}
                <span className="text-[var(--color-accent)]">AI-Powered Full-Stack Developer</span>{' '}
                building solutions for humanity &amp; an{' '}
                <span className="text-[var(--color-foreground)] font-bold">Air Quality Research Trainee</span>.
              </motion.h1>

              <motion.p
                custom={1}
                variants={fadeUp}
                className="text-[var(--color-muted)] text-base md:text-lg leading-relaxed mb-8"
              >
                Driven by curiosity, technical problem solving, and community impact. I combine artificial intelligence, environmental data science, and full-stack web engineering to build solutions that serve people. Recognized by{' '}
                <a
                  href="https://www.spaceappschallenge.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-accent)] hover:opacity-70 transition-opacity font-semibold"
                >
                  NASA Space Apps
                </a>{' '}
                and{' '}
                <a
                  href="https://africanscholars.yale.edu/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-accent)] hover:opacity-70 transition-opacity font-semibold"
                >
                  Yale (YYAS)
                </a>.
              </motion.p>

              <motion.div custom={2} variants={fadeUp} className="flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="px-6 py-3.5 rounded-full bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-lg shadow-[var(--color-accent)]/20"
                >
                  Explore Projects
                </a>
                <a
                  href="/Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 rounded-full border border-[var(--color-border)] bg-[var(--color-card-bg)] text-[var(--color-foreground)] font-semibold text-sm hover:border-[var(--color-accent)]/40 hover:text-[var(--color-accent)] transition-all flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                  Download CV / Resume
                </a>
              </motion.div>
            </motion.div>

            {/* Portrait */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="relative w-[240px] h-[300px] md:w-[300px] md:h-[380px] mx-auto md:mx-0 group"
            >
              <div className="absolute inset-0 bg-[var(--color-accent)] rounded-2xl translate-x-3 translate-y-3" />
              <div className="relative w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-[var(--color-border)]">
                <Image
                  src="/portrait.png"
                  alt="Abdurahman H Beriso"
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  priority
                />
              </div>
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════  ABOUT  ═══════════════════════ */}
        <section id="about" className="py-20 px-6 lg:px-10 bg-[var(--color-card-bg)]">
          <div className="max-w-[1200px] mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={stagger}
            >
              <motion.h2
                custom={0}
                variants={fadeUp}
                className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-4"
              >
                About Me
              </motion.h2>
              <motion.p
                custom={1}
                variants={fadeUp}
                className="text-[var(--color-foreground)] text-xl md:text-2xl leading-relaxed max-w-[850px] mb-12"
              >
                I am an AI-Powered Full-Stack Developer and Air Quality Research Trainee dedicated to crafting intelligent software that serves humanity. Guided by strong curiosity and end-to-end problem-solving skills, I turn complex technical challenges into accessible, impactful products — communicating ideas clearly across engineering, research, and community contexts.
              </motion.p>
            </motion.div>

            {/* Achievement cards (clickable → detail page) */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
              className="grid grid-cols-2 md:grid-cols-4 gap-4"
            >
              {ACHIEVEMENTS.map((a, i) => (
                <motion.div key={a.slug} custom={i} variants={fadeUp}>
                  <Link
                    href={`/achievement/${a.slug}`}
                    className="block bg-[var(--color-background)] rounded-2xl p-6 border border-[var(--color-border)] hover:border-[var(--color-accent)]/30 hover:shadow-lg transition-all duration-300 group cursor-pointer h-full"
                  >
                    <div className="text-3xl mb-3">{a.icon}</div>
                    <h3 className="text-sm font-bold text-[var(--color-foreground)] mb-1 group-hover:text-[var(--color-accent)] transition-colors">
                      {a.title}
                    </h3>
                    <p className="text-xs text-[var(--color-muted)]">{a.subtitle}</p>
                    <span className="inline-flex items-center gap-1 mt-3 text-xs font-medium text-[var(--color-accent)] opacity-0 group-hover:opacity-100 transition-opacity">
                      View details
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </span>
                  </Link>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════  SKILLS  ═══════════════════════ */}
        <section id="skills" className="py-20 px-6 lg:px-10">
          <div className="max-w-[1200px] mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
            >
              <motion.h2
                custom={0}
                variants={fadeUp}
                className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-4"
              >
                Core Competencies
              </motion.h2>
              <motion.h3
                custom={1}
                variants={fadeUp}
                className="text-3xl md:text-4xl font-extrabold text-[var(--color-foreground)] mb-12"
              >
                Technical Skills &amp; Domain Expertise
              </motion.h3>
            </motion.div>

            <div className="grid md:grid-cols-2 gap-6">
              {SKILL_CATEGORIES.map((cat, i) => (
                <motion.div
                  key={cat.title}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  custom={i}
                  variants={fadeUp}
                  className="bg-[var(--color-card-bg)] rounded-2xl p-8 border border-[var(--color-border)] hover:border-[var(--color-accent)]/30 hover:shadow-lg transition-all duration-300"
                >
                  <div className="text-4xl mb-4">{cat.icon}</div>
                  <h4 className="text-xl font-bold text-[var(--color-foreground)] mb-2">
                    {cat.title}
                  </h4>
                  <p className="text-sm text-[var(--color-muted)] mb-6 leading-relaxed">
                    {cat.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3 py-1.5 text-xs font-medium rounded-full bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-foreground)]"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════  PROJECTS  ═══════════════════════ */}
        <section id="projects" className="py-20 px-6 lg:px-10 bg-[var(--color-card-bg)]">
          <div className="max-w-[1200px] mx-auto">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-12"
            >
              Selected Work &amp; Projects
            </motion.h2>

            <div className="grid md:grid-cols-2 gap-8">
              {PROJECTS.map((p, i) => (
                <motion.div
                  key={p.slug}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  custom={i}
                  variants={fadeUp}
                >
                  <Link
                    href={`/project/${p.slug}`}
                    className="group block bg-[var(--color-background)] rounded-2xl overflow-hidden border border-[var(--color-border)] hover:border-[var(--color-accent)]/30 hover:shadow-xl transition-all duration-300"
                  >
                    {/* Card text */}
                    <div className="p-8">
                      <h3 className="text-2xl font-bold text-[var(--color-foreground)] mb-1 group-hover:text-[var(--color-accent)] transition-colors">
                        {p.title}
                      </h3>
                      <p className="text-sm text-[var(--color-muted)] mb-4">{p.subtitle}</p>
                      <span className="inline-flex items-center gap-1 text-sm font-medium text-[var(--color-accent)]">
                        View project details{' '}
                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                      </span>
                    </div>

                    {/* Card image */}
                    <div className="relative w-full aspect-[16/10] bg-[var(--color-card-bg)]">
                      <Image
                        src={p.image}
                        alt={p.title}
                        fill
                        className="object-cover group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* ═══════════════════════  INTERVIEWS (YouTube)  ═══════════════════════ */}
        <section className="py-16 px-6 lg:px-10">
          <div className="max-w-[1200px] mx-auto">
            <motion.h2
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-sm font-semibold uppercase tracking-widest text-[var(--color-accent)] mb-8"
            >
              Mentions &amp; TV Interviews
            </motion.h2>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
              className="grid md:grid-cols-2 gap-6"
            >
              {INTERVIEWS.map((iv, i) => (
                <YouTubeCard
                  key={iv.youtubeId}
                  youtubeId={iv.youtubeId}
                  startTime={iv.startTime}
                  title={iv.title}
                  outlet={iv.outlet}
                  desc={iv.desc}
                  index={i}
                />
              ))}
            </motion.div>
          </div>
        </section>

        {/* ═══════════════════════  CONTACT / FOOTER  ═══════════════════════ */}
        <section id="contact" className="py-24 px-6 lg:px-10 bg-[var(--color-card-bg)]">
          <div className="max-w-[700px] mx-auto">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={stagger}
              className="text-center"
            >
              <motion.h2
                custom={0}
                variants={fadeUp}
                className="text-3xl md:text-4xl font-bold text-[var(--color-foreground)] mb-4"
              >
                Let&apos;s Connect
              </motion.h2>

              <motion.p
                custom={1}
                variants={fadeUp}
                className="text-[var(--color-muted)] mb-8"
              >
                Interested in collaborations, international opportunities, or discussing technical projects? Reach out below or email me directly at{' '}
                <a href="mailto:abdurahman.h.beriso@gmail.com" className="text-[var(--color-accent)] font-medium underline">
                  abdurahman.h.beriso@gmail.com
                </a>
              </motion.p>

              {/* Interactive Contact Form */}
              <motion.form
                custom={2}
                variants={fadeUp}
                onSubmit={handleContactSubmit}
                className="bg-[var(--color-background)] border border-[var(--color-border)] rounded-2xl p-6 md:p-8 text-left space-y-5 shadow-lg mb-10"
              >
                <div>
                  <label htmlFor="name" className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)] mb-2">
                    Your Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Jane Doe"
                    className="w-full px-4 py-3 rounded-xl bg-[var(--color-card-bg)] border border-[var(--color-border)] text-[var(--color-foreground)] focus:outline-none focus:border-[var(--color-accent)] transition-colors text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)] mb-2">
                    Your Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jane@example.com"
                    className="w-full px-4 py-3 rounded-xl bg-[var(--color-card-bg)] border border-[var(--color-border)] text-[var(--color-foreground)] focus:outline-none focus:border-[var(--color-accent)] transition-colors text-sm"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-[var(--color-muted)] mb-2">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Hello Abdurahman, I'd like to talk about..."
                    className="w-full px-4 py-3 rounded-xl bg-[var(--color-card-bg)] border border-[var(--color-border)] text-[var(--color-foreground)] focus:outline-none focus:border-[var(--color-accent)] transition-colors text-sm resize-none"
                  />
                </div>

                {formStatus.error && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 text-xs">
                    {formStatus.error}
                  </div>
                )}

                {formStatus.success && (
                  <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-500 text-xs font-medium">
                    ✓ Thank you! Your message has been sent successfully.
                  </div>
                )}

                <button
                  type="submit"
                  disabled={formStatus.loading}
                  className="w-full py-3.5 rounded-xl bg-[var(--color-accent)] text-white font-semibold text-sm hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {formStatus.loading ? 'Sending Message...' : 'Send Message'}
                </button>
              </motion.form>

              <motion.div
                custom={3}
                variants={fadeUp}
                className="flex justify-center gap-6"
              >
                {SOCIALS.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="w-10 h-10 rounded-full bg-[var(--color-background)] border border-[var(--color-border)] flex items-center justify-center text-[var(--color-muted)] hover:text-[var(--color-accent)] hover:border-[var(--color-accent)]/30 transition-all duration-200"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d={s.iconPath} />
                    </svg>
                  </a>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Footer bar */}
        <footer className="border-t border-[var(--color-border)] py-6 px-6 text-center text-xs text-[var(--color-muted)]">
          &copy; {new Date().getFullYear()} Abdurahman H Beriso. Built with Next.js.
        </footer>
      </main>
    </>
  );
}