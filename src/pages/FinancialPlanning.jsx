import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ChevronRight, Clock, Users, Award, Shield, Heart, Home, Car, GraduationCap, TrendingUp, Landmark, CheckCircle } from 'lucide-react';
import familyHeroImg from '../assets/fp-family-hero.png';

/* ─── floating particles data ─── */
const PARTICLES = Array.from({ length: 14 }, (_, i) => ({
  left: `${8 + i * 6.3}%`,
  top: `${12 + (i % 5) * 14}%`,
  delay: `${i * 0.4}s`,
  dur: `${3 + (i % 4)}s`,
  size: i % 3 === 0 ? 6 : i % 3 === 1 ? 4 : 3,
  opacity: 0.22 + (i % 4) * 0.07,
}));

/* ─── Shield icon badges around the family ─── */
const SHIELD_BADGES = [
  { label: 'Life Insurance', icon: <Shield className="h-3.5 w-3.5 text-blue-600" />, pos: 'top-5 -left-7', delay: 0 },
  { label: 'Health', icon: <Heart className="h-3.5 w-3.5 text-rose-500" />, pos: 'top-20 -right-7', delay: 0.3 },
  { label: 'Home', icon: <Home className="h-3.5 w-3.5 text-emerald-600" />, pos: 'bottom-24 -left-8', delay: 0.6 },
  { label: 'Car', icon: <Car className="h-3.5 w-3.5 text-amber-600" />, pos: 'bottom-8 -right-7', delay: 0.9 },
  { label: 'Family', icon: <Users className="h-3.5 w-3.5 text-violet-600" />, pos: 'bottom-40 -right-8', delay: 1.2 },
];

/* ─── Why-choose cards ─── */
const WHY_CARDS = [
  { icon: Shield, label: 'Financial Security', desc: 'Protect your family income with tailored life & health covers.' },
  { icon: Users, label: 'Family Protection', desc: 'Ensure loved ones are safe regardless of life\'s uncertainties.' },
  { icon: GraduationCap, label: 'Child Education', desc: 'Build inflation-proof education funds for every milestone.' },
  { icon: Landmark, label: 'Retirement Planning', desc: 'Create guaranteed cashflows for a dignified retirement.' },
  { icon: TrendingUp, label: 'Wealth Creation', desc: 'Grow capital systematically through SIPs and smart allocation.' },
  { icon: CheckCircle, label: 'Tax Saving', desc: 'Leverage Sec 80C, 80D & 10(10D) to keep more of what you earn.' },
];

export default function FinancialPlanning({ onOpenModal }) {
  return (
    <div className="relative min-h-screen overflow-x-hidden" style={{ paddingTop: '80px' }}>

      {/* ══════════════════════════════════════════════════
          HERO SECTION — Premium 2-Column
      ══════════════════════════════════════════════════ */}
      <section
        className="relative w-full flex items-center overflow-hidden"
        style={{
          minHeight: 'calc(100vh - 80px)',
          background: 'linear-gradient(135deg, #f0f7ff 0%, #e8f4fd 45%, #eef2ff 100%)',
        }}
      >
        {/* ── Animated background SVG waves ── */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <svg
            className="fp-wave absolute bottom-0 left-0 w-full"
            viewBox="0 0 1440 320"
            preserveAspectRatio="none"
            style={{ height: '52%' }}
          >
            <defs>
              <linearGradient id="fpWave1" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#0F4C81" stopOpacity="0.07" />
                <stop offset="100%" stopColor="#1E88E5" stopOpacity="0.04" />
              </linearGradient>
              <linearGradient id="fpWave2" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#1E88E5" stopOpacity="0.05" />
                <stop offset="100%" stopColor="#0F4C81" stopOpacity="0.09" />
              </linearGradient>
            </defs>
            <path d="M0,160 C360,240 720,80 1080,160 C1260,200 1380,120 1440,140 L1440,320 L0,320 Z" fill="url(#fpWave1)" className="fp-wave-path-1" />
            <path d="M0,200 C240,140 480,260 720,200 C960,140 1200,240 1440,180 L1440,320 L0,320 Z" fill="url(#fpWave2)" className="fp-wave-path-2" />
          </svg>

          {/* Glow orbs */}
          <div className="fp-orb fp-orb-1" />
          <div className="fp-orb fp-orb-2" />
          <div className="fp-orb fp-orb-3" />

          {/* Floating particles */}
          {PARTICLES.map((p, i) => (
            <div
              key={i}
              className="fp-particle"
              style={{
                left: p.left, top: p.top,
                width: p.size, height: p.size,
                opacity: p.opacity,
                animationDelay: p.delay,
                animationDuration: p.dur,
              }}
            />
          ))}
        </div>

        {/* ── Main 2-column grid ── */}
        <div className="relative z-10 mx-auto max-w-7xl w-full px-6 sm:px-10 lg:px-16 xl:px-24 py-16 lg:py-0">
          <div
            className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-10 items-center"
            style={{ minHeight: 'calc(100vh - 80px)' }}
          >

            {/* ════════ LEFT COLUMN ════════ */}
            <div className="flex flex-col justify-center space-y-7 order-2 lg:order-1">

              {/* Brand badge */}
              <motion.div
                initial={{ opacity: 0, y: -18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-full border fp-glass-pill"
              >
                <Sparkles className="h-3.5 w-3.5 text-yellow-500 shrink-0" />
                <span className="text-[11px] font-bold uppercase tracking-widest" style={{ color: '#0F4C81' }}>
                  Rahul Kulkarni Financial Services
                </span>
              </motion.div>

              {/* Headline */}
              <motion.div
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.85, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              >
                <h1
                  className="font-sans font-extrabold leading-[1.1] tracking-tight"
                  style={{ fontSize: 'clamp(2.5rem, 5.5vw, 4.2rem)' }}
                >
                  <span className="block" style={{ color: '#0F4C81' }}>Secure Today,</span>
                  <span
                    className="block"
                    style={{
                      background: 'linear-gradient(118deg, #1E88E5 0%, #0F4C81 65%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Smile Tomorrow
                  </span>
                </h1>
                <p className="mt-5 text-base lg:text-lg leading-relaxed max-w-lg" style={{ color: '#374151' }}>
                  Expert financial planning that protects your family today and builds lasting wealth for tomorrow.
                  18+ years of trusted, personalised guidance.
                </p>
              </motion.div>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap gap-4"
              >
                <motion.button
                  whileHover={{ scale: 1.04, boxShadow: '0 18px 44px rgba(15,76,129,0.34)' }}
                  whileTap={{ scale: 0.97 }}
                  onClick={onOpenModal}
                  className="fp-btn-primary group relative overflow-hidden"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Get Free Consultation
                    <ChevronRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <span className="fp-btn-shine" />
                </motion.button>

                <motion.a
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  href="#fp-why"
                  className="fp-btn-secondary"
                >
                  Explore Plans
                </motion.a>
              </motion.div>

              {/* Trust stat pills */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-wrap gap-3 pt-1"
              >
                {[
                  { Icon: Clock, label: '18+ Years', sub: 'Experience' },
                  { Icon: Users, label: '1,000+', sub: 'Families Protected' },
                  { Icon: Award, label: 'MDRT', sub: 'Qualified' },
                ].map(({ Icon, label, sub }) => (
                  <div key={sub} className="fp-stat-pill">
                    <Icon className="h-4 w-4 shrink-0" style={{ color: '#1E88E5' }} />
                    <div>
                      <span className="block text-xs font-bold" style={{ color: '#0F4C81' }}>{label}</span>
                      <span className="block text-[10px] font-semibold" style={{ color: '#64748b' }}>{sub}</span>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* ════════ RIGHT COLUMN — Family + Shield ════════ */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92, x: 40 }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              transition={{ duration: 1.0, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="relative flex items-center justify-center order-1 lg:order-2"
            >
              {/* Blue gradient shell */}
              <div className="fp-right-card">

                {/* Inner decorative ellipses */}
                <div className="absolute inset-0 overflow-hidden rounded-[28px] pointer-events-none">
                  <svg viewBox="0 0 500 500" className="absolute -bottom-10 -right-10 w-[70%] opacity-20">
                    <defs>
                      <linearGradient id="fpInner" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#ffffff" stopOpacity="0.6" />
                        <stop offset="100%" stopColor="#93c5fd" stopOpacity="0.1" />
                      </linearGradient>
                    </defs>
                    <ellipse cx="250" cy="300" rx="220" ry="180" fill="url(#fpInner)" />
                    <ellipse cx="320" cy="200" rx="160" ry="120" fill="url(#fpInner)" opacity="0.5" />
                  </svg>
                </div>

                {/* Glowing protection shield SVG overlay */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                  <motion.div
                    animate={{ scale: [1, 1.025, 1], opacity: [0.65, 1, 0.65] }}
                    transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-full h-full"
                  >
                    <svg viewBox="0 0 400 480" className="w-full h-full" fill="none">
                      <defs>
                        <radialGradient id="fpShieldGlow" cx="50%" cy="50%" r="50%">
                          <stop offset="0%" stopColor="#1E88E5" stopOpacity="0.20" />
                          <stop offset="60%" stopColor="#0F4C81" stopOpacity="0.08" />
                          <stop offset="100%" stopColor="#0F4C81" stopOpacity="0" />
                        </radialGradient>
                        <linearGradient id="fpShieldStroke" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.95" />
                          <stop offset="50%" stopColor="#1E88E5" stopOpacity="0.75" />
                          <stop offset="100%" stopColor="#0F4C81" stopOpacity="0.50" />
                        </linearGradient>
                        <filter id="fpShieldBlur">
                          <feGaussianBlur stdDeviation="5" />
                        </filter>
                      </defs>
                      {/* Glow fill */}
                      <path d="M200 28 L342 88 L342 228 C342 332 260 402 200 432 C140 402 58 332 58 228 L58 88 Z" fill="url(#fpShieldGlow)" />
                      {/* Blurred glow stroke */}
                      <path d="M200 28 L342 88 L342 228 C342 332 260 402 200 432 C140 402 58 332 58 228 L58 88 Z" stroke="#60a5fa" strokeWidth="5" strokeOpacity="0.30" filter="url(#fpShieldBlur)" fill="none" />
                      {/* Crisp stroke */}
                      <path d="M200 28 L342 88 L342 228 C342 332 260 402 200 432 C140 402 58 332 58 228 L58 88 Z" stroke="url(#fpShieldStroke)" strokeWidth="2.5" fill="none" strokeLinejoin="round" />
                      {/* Accent dots */}
                      <circle cx="200" cy="28" r="5" fill="#60a5fa" opacity="0.85" />
                      <circle cx="58" cy="88" r="4" fill="#1E88E5" opacity="0.65" />
                      <circle cx="342" cy="88" r="4" fill="#1E88E5" opacity="0.65" />
                    </svg>
                  </motion.div>
                </div>

                {/* Family photo — subtle float */}
                <motion.div
                  animate={{ y: [0, -9, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative z-10 w-full"
                >
                  <img
                    src={familyHeroImg}
                    alt="Happy Indian family — Rahul Kulkarni Financial Services"
                    className="w-full object-cover rounded-[20px]"
                    loading="eager"
                    style={{ minHeight: '320px', maxHeight: '520px' }}
                  />
                  {/* Subtle blue vignette */}
                  <div
                    className="absolute inset-0 rounded-[20px]"
                    style={{ background: 'linear-gradient(180deg,rgba(15,76,129,0.03) 0%,rgba(15,76,129,0.16) 100%)' }}
                  />
                </motion.div>

                {/* Floating shield badge pills */}
                {SHIELD_BADGES.map(({ label, icon, pos, delay }) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1, y: [0, -5, 0] }}
                    transition={{
                      opacity: { duration: 0.5, delay: 0.8 + delay },
                      scale: { duration: 0.5, delay: 0.8 + delay },
                      y: { duration: 2.5 + delay * 0.3, repeat: Infinity, ease: 'easeInOut', delay },
                    }}
                    className={`absolute ${pos} z-30 fp-shield-badge`}
                  >
                    {icon}
                    <span className="text-[10px] font-bold" style={{ color: '#0F4C81' }}>{label}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          WHY FINANCIAL PLANNING MATTERS — 6 icon cards
      ══════════════════════════════════════════════════ */}
      <section id="fp-why" className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-16">
          <div className="text-center mb-14">
            <span className="text-xs font-bold uppercase tracking-widest" style={{ color: '#1E88E5' }}>Why It Matters</span>
            <h2 className="mt-2 font-sans font-extrabold text-3xl sm:text-4xl" style={{ color: '#0F4C81' }}>
              Why Financial Planning Matters
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full" style={{ background: 'linear-gradient(90deg,#1E88E5,#0F4C81)' }} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_CARDS.map(({ icon: Icon, label, desc }, i) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: i * 0.09, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -8, boxShadow: '0 24px 50px rgba(15,76,129,0.13)' }}
                className="fp-why-card"
              >
                <div className="fp-why-icon-wrap">
                  <Icon className="h-5 w-5" style={{ color: '#1E88E5' }} />
                </div>
                <h3 className="mt-4 font-sans font-bold text-base" style={{ color: '#0F4C81' }}>{label}</h3>
                <p className="mt-2 text-sm leading-relaxed" style={{ color: '#64748b' }}>{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════════════════
          LARGE CTA BANNER
      ══════════════════════════════════════════════════ */}
      <section
        className="relative py-24 overflow-hidden"
        style={{ background: 'linear-gradient(135deg,#0F4C81 0%,#1E88E5 100%)' }}
      >
        {/* Slow-moving particles */}
        {Array.from({ length: 10 }).map((_, i) => (
          <div
            key={i}
            className="fp-cta-particle"
            style={{
              left: `${5 + i * 9.5}%`,
              top: `${10 + (i % 4) * 22}%`,
              width: i % 2 === 0 ? '8px' : '5px',
              height: i % 2 === 0 ? '8px' : '5px',
              animationDelay: `${i * 0.6}s`,
              animationDuration: `${5 + (i % 3) * 2}s`,
            }}
          />
        ))}

        <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="text-xs font-bold uppercase tracking-widest text-blue-200">Take Action Now</span>
            <h2 className="mt-3 font-sans font-extrabold text-white leading-tight"
              style={{ fontSize: 'clamp(1.9rem, 4vw, 3rem)' }}>
              Ready to Secure Your Family's Future?
            </h2>
            <p className="mt-4 text-blue-100 text-base max-w-xl mx-auto leading-relaxed">
              Join over 1,000 families who trust Rahul Kulkarni for expert financial planning, protection, and peace of mind.
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <motion.button
                whileHover={{ scale: 1.05, boxShadow: '0 16px 40px rgba(0,0,0,0.25)' }}
                whileTap={{ scale: 0.97 }}
                onClick={onOpenModal}
                className="fp-cta-btn-white"
              >
                Get Free Consultation
              </motion.button>

              <motion.a
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                href="https://wa.me/919823456789"
                target="_blank"
                rel="noopener noreferrer"
                className="fp-cta-btn-whatsapp"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z" />
                  <path d="M12 0C5.373 0 0 5.373 0 12c0 2.123.557 4.116 1.533 5.845L.057 23.5l5.806-1.52A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.79 9.79 0 01-5.032-1.387l-.36-.215-3.742.981.998-3.645-.235-.374A9.794 9.794 0 012.182 12C2.182 6.57 6.57 2.182 12 2.182S21.818 6.57 21.818 12 17.43 21.818 12 21.818z" />
                </svg>
                WhatsApp Now
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
