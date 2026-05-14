import React, { useState, useEffect, useRef } from 'react';
import './App.css';

/* ─── DATA ─────────────────────────────────────── */

const programs = [
  {
    id: 1,
    title: 'Strength Training',
    desc: 'Build raw power with progressive overload techniques guided by certified strength coaches.',
    icon: 'bi-trophy-fill',
    badge: 'Popular',
    img: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?w=600&q=80',
    link: '#programs',
  },
  {
    id: 2,
    title: 'HIIT & Cardio',
    desc: 'High-intensity interval training that torches fat and boosts cardiovascular endurance.',
    icon: 'bi-lightning-charge-fill',
    badge: 'Intense',
    img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80',
    link: '#programs',
  },
  {
    id: 3,
    title: 'Yoga & Mobility',
    desc: 'Restore balance and flexibility with mindful sessions designed for every fitness level.',
    icon: 'bi-wind',
    badge: 'Relaxing',
    img: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80',
    link: '#programs',
  },
  {
    id: 4,
    title: 'Boxing & MMA',
    desc: 'Learn striking, grappling, and combat conditioning from experienced fight coaches.',
    icon: 'bi-shield-fill',
    badge: 'Combat',
    img: 'https://images.unsplash.com/photo-1549719386-74dfcbf7dbed?q=80&w=800',
    link: '#programs',
  },
  {
    id: 5,
    title: 'Bodybuilding',
    desc: 'Sculpt your physique with hypertrophy-focused programming and nutritional guidance.',
    icon: 'bi-person-fill',
    badge: 'Aesthetic',
    img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=600&q=80',
    link: '#programs',
  },
  {
    id: 6,
    title: 'CrossFit',
    desc: 'Functional movements at high intensity to build total-body athleticism and mental grit.',
    icon: 'bi-gear-wide-connected',
    badge: 'Athletic',
    img: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?w=600&q=80',
    link: '#programs',
  },
];

const trainers = [
  {
    id: 1,
    name: 'Marcus Reed',
    specialty: 'Strength & Power',
    exp: '12 years experience',
    img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=500&q=80',
  },
  {
    id: 2,
    name: 'Sofia Morales',
    specialty: 'HIIT & Nutrition',
    exp: '8 years experience',
    img: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?w=500&q=80',
  },
  {
    id: 3,
    name: 'Kai Nakamura',
    specialty: 'Combat & MMA',
    exp: '15 years experience',
    img: 'https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?w=500&q=80',
  },
  {
    id: 4,
    name: 'Lena Fischer',
    specialty: 'Yoga & Mobility',
    exp: '10 years experience',
    img: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=500&q=80',
  },
];

const galleryImgs = [
  'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&q=80',
  'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&q=80',
  'https://images.unsplash.com/photo-1604480133435-25b86862d276?w=600&q=80',
  'https://images.unsplash.com/photo-1526506118085-60ce8714f8c5?w=600&q=80',
  'https://images.unsplash.com/photo-1540497077202-7c8a3999166f?w=600&q=80',
];

const plans = [
  {
    tier: 'Starter',
    price: 29,
    features: [
      { text: 'Gym floor access', active: true },
      { text: 'Locker room', active: true },
      { text: '2 group classes/week', active: true },
      { text: 'Personal trainer', active: false },
      { text: 'Nutrition coaching', active: false },
    ],
    featured: false,
  },
  {
    tier: 'Pro',
    price: 59,
    features: [
      { text: 'Unlimited gym access', active: true },
      { text: 'Locker room + towels', active: true },
      { text: 'Unlimited classes', active: true },
      { text: '4 PT sessions/month', active: true },
      { text: 'Nutrition coaching', active: false },
    ],
    featured: true,
  },
  {
    tier: 'Elite',
    price: 99,
    features: [
      { text: 'Unlimited gym access', active: true },
      { text: 'Premium locker suite', active: true },
      { text: 'Unlimited classes', active: true },
      { text: 'Unlimited PT sessions', active: true },
      { text: 'Full nutrition plan', active: true },
    ],
    featured: false,
  },
];

const marqueeItems = ['Strength', 'Endurance', 'Power', 'Focus', 'Discipline', 'Results', 'Performance', 'Commitment'];

/* ─── HOOKS ─────────────────────────────────────── */

function useScrollReveal(threshold = 0.15) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { setVisible(true); obs.disconnect(); } },
      { threshold }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [threshold]);

  return [ref, visible];
}

/* ─── COMPONENTS ────────────────────────────────── */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`navbar navbar-expand-lg navbar-ironforge${scrolled ? ' shadow' : ''}`}
      style={{ boxShadow: scrolled ? '0 4px 30px rgba(0,0,0,0.5)' : 'none' }}
    >
      <div className="container">
        <a className="navbar-brand" href="#hero">
          IRON<span>FORGE</span>
        </a>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navMain"
        >
          <span className="navbar-toggler-icon" />
        </button>
        <div className="collapse navbar-collapse" id="navMain">
          <ul className="navbar-nav mx-auto gap-1">
            {[['#programs', 'Programs'], ['#about', 'About'], ['#trainers', 'Trainers'], ['#pricing', 'Pricing'], ['#gallery', 'Gallery']].map(([href, label]) => (
              <li className="nav-item" key={href}>
                <a className="nav-link" href={href}>{label}</a>
              </li>
            ))}
          </ul>
          <a href="#contact" className="nav-link navbar-join-btn ms-2">Join Now</a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  const [bgLoaded, setBgLoaded] = useState(false);

  useEffect(() => {
    const img = new Image();
    img.src = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=1600&q=80';
    img.onload = () => setBgLoaded(true);
  }, []);

  return (
    <section id="hero" className="hero">
      <div className={`hero-bg${bgLoaded ? ' loaded' : ''}`} />
      <div className="hero-overlay" />
      <div className="container hero-content">
        <div className="row align-items-center">
          <div className="col-lg-8">
            <p className="hero-eyebrow anim-fadeUp">Welcome to IronForge</p>
            <h1 className="hero-title anim-fadeUp delay-2">
              FORGE<br />YOUR<br /><span>LEGACY</span>
            </h1>
            <p className="hero-subtitle anim-fadeUp delay-3">
              Elite training, world-class coaches, and a community built on sweat and results. Your transformation starts the moment you walk through our doors.
            </p>
            <div className="d-flex flex-wrap gap-3 mt-5 anim-fadeUp delay-4">
              <a href="#contact" className="hero-cta-primary">Start Free Trial</a>
              <a href="#programs" className="hero-cta-secondary">Explore Programs</a>
            </div>
          </div>
        </div>

        <div className="row hero-stats anim-fadeUp delay-6">
          {[['3,200+', 'Active Members'], ['48', 'Weekly Classes'], ['22', 'Expert Trainers'], ['14', 'Years Strong']].map(([num, lbl]) => (
            <div className="col-6 col-md-3 mb-4 mb-md-0 stat-item" key={lbl}>
              <div className="stat-number">{num}</div>
              <div className="stat-label">{lbl}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="hero-scroll-hint">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  );
}

function MarqueeBand() {
  const items = [...marqueeItems, ...marqueeItems];
  return (
    <div className="marquee-band">
      <div className="marquee-inner">
        {items.map((t, i) => (
          <span key={i} className="marquee-item">
            {t} <span className="marquee-dot" />
          </span>
        ))}
      </div>
    </div>
  );
}

function Programs() {
  const [ref, visible] = useScrollReveal();
  return (
    <section id="programs" className="programs-section" ref={ref}>
      <div className="container">
        <div className="row mb-5">
          <div className="col-lg-6">
            <p className={`section-eyebrow${visible ? ' anim-fadeUp' : ''}`}>What We Offer</p>
            <h2 className={`section-title${visible ? ' anim-fadeUp delay-2' : ''}`}>OUR <span>PROGRAMS</span></h2>
            <div className={`section-divider${visible ? ' anim-fadeUp delay-3' : ''}`} />
            <p className={`section-lead${visible ? ' anim-fadeUp delay-4' : ''}`}>
              Expertly designed programs for every goal — whether you're here to bulk up, lean out, fight better, or simply move more freely.
            </p>
          </div>
        </div>
        <div className="row g-4">
          {programs.map((p, i) => (
            <div className={`col-md-6 col-lg-4${visible ? ` anim-fadeUp delay-${i + 2}` : ''}`} key={p.id}>
              <div className="program-card">
                <div className="program-img-wrap">
                  <img src={p.img} alt={p.title} className="program-img" loading="lazy" />
                  <span className="program-badge">{p.badge}</span>
                </div>
                <div className="program-body">
                  <i className={`bi ${p.icon} program-icon`} />
                  <h3 className="program-title">{p.title}</h3>
                  <p className="program-desc">{p.desc}</p>
                  <a href={p.link} className="program-link">
                    Learn More <i className="bi bi-arrow-right" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  const [ref, visible] = useScrollReveal();
  return (
    <section id="about" className="about-section" ref={ref}>
      <div className="container">
        <div className="row align-items-center g-5">
          <div className={`col-lg-5${visible ? ' anim-slideRight' : ''}`}>
            <div className="about-img-wrap">
              <div className="about-red-border" />
              <img
                src="https://images.unsplash.com/photo-1549060279-7e168fcee0c2?w=700&q=80"
                alt="About IronForge"
                loading="lazy"
              />
              <div className="about-red-accent" />
            </div>
          </div>
          <div className={`col-lg-7${visible ? ' anim-slideLeft delay-2' : ''}`}>
            <p className="section-eyebrow">Our Story</p>
            <h2 className="section-title">BUILT ON <span>IRON</span><br />AND SWEAT</h2>
            <div className="section-divider" />
            <p className="section-lead mb-4">
              Founded in 2010, IronForge has grown from a single training floor to a 12,000 sq ft state-of-the-art facility. We believe that every person — regardless of fitness level — deserves elite coaching, premium equipment, and a culture that lifts everyone up.
            </p>
            <div className="mt-3">
              {[
                { icon: 'bi-patch-check-fill', title: 'Certified Elite Coaches', desc: 'All trainers hold internationally recognized certifications and maintain active CPD.' },
                { icon: 'bi-gear-wide-connected', title: 'Premium Equipment', desc: '600+ pieces of equipment including strength, cardio, and recovery zones.' },
                { icon: 'bi-people-fill', title: 'Community-First Culture', desc: 'A judgment-free environment where every member is supported and celebrated.' },
                { icon: 'bi-graph-up-arrow', title: 'Proven Results', desc: 'Over 3,200 members trust us with their transformation journey.' },
              ].map(f => (
                <div className="feature-item" key={f.title}>
                  <i className={`bi ${f.icon} feature-icon`} />
                  <div>
                    <div className="feature-title">{f.title}</div>
                    <div className="feature-desc">{f.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Trainers() {
  const [ref, visible] = useScrollReveal();
  return (
    <section id="trainers" className="trainers-section" ref={ref}>
      <div className="container">
        <div className="row mb-5">
          <div className="col-lg-6">
            <p className={`section-eyebrow${visible ? ' anim-fadeUp' : ''}`}>Meet the Team</p>
            <h2 className={`section-title${visible ? ' anim-fadeUp delay-2' : ''}`}>EXPERT <span>TRAINERS</span></h2>
            <div className={`section-divider${visible ? ' anim-fadeUp delay-3' : ''}`} />
            <p className={`section-lead${visible ? ' anim-fadeUp delay-4' : ''}`}>
              Our coaches are passionate, certified, and relentless in helping you hit your goals.
            </p>
          </div>
        </div>
        <div className="row g-4">
          {trainers.map((t, i) => (
            <div className={`col-sm-6 col-lg-3${visible ? ` anim-scaleIn delay-${i + 2}` : ''}`} key={t.id}>
              <div className="trainer-card">
                <div className="trainer-img-wrap">
                  <img src={t.img} alt={t.name} className="trainer-img" loading="lazy" />
                  <div className="trainer-overlay" />
                  <div className="trainer-socials">
                    <a href="#trainers" aria-label="Instagram"><i className="bi bi-instagram" /></a>
                    <a href="#trainers" aria-label="Twitter"><i className="bi bi-twitter-x" /></a>
                    <a href="#trainers" aria-label="LinkedIn"><i className="bi bi-linkedin" /></a>
                  </div>
                </div>
                <div className="trainer-info">
                  <div className="trainer-specialty">{t.specialty}</div>
                  <div className="trainer-name">{t.name}</div>
                  <div className="trainer-exp">{t.exp}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const [ref, visible] = useScrollReveal();
  return (
    <section id="pricing" className="pricing-section" ref={ref}>
      <div className="container">
        <div className="row mb-5 justify-content-center text-center">
          <div className="col-lg-6">
            <p className={`section-eyebrow${visible ? ' anim-fadeUp' : ''}`}>Membership</p>
            <h2 className={`section-title${visible ? ' anim-fadeUp delay-2' : ''}`}>SIMPLE <span>PRICING</span></h2>
            <div className={`section-divider mx-auto${visible ? ' anim-fadeUp delay-3' : ''}`} />
            <p className={`section-lead mx-auto${visible ? ' anim-fadeUp delay-4' : ''}`}>
              No contracts, no hidden fees. Just pick the plan that fits your goals and get started today.
            </p>
          </div>
        </div>
        <div className="row g-4 justify-content-center">
          {plans.map((plan, i) => (
            <div className={`col-md-6 col-lg-4${visible ? ` anim-fadeUp delay-${i + 3}` : ''}`} key={plan.tier}>
              <div className={`price-card${plan.featured ? ' featured' : ''}`}>
                <div className="price-tier">{plan.tier}</div>
                <div className="price-value">
                  <sup>$</sup>{plan.price}
                  <span className="price-period">/month</span>
                </div>
                <div className="price-divider" />
                {plan.features.map(f => (
                  <div className={`price-feature${f.active ? '' : ' muted'}`} key={f.text}>
                    <i className={`bi ${f.active ? 'bi-check-circle-fill' : 'bi-x-circle'}`} />
                    {f.text}
                  </div>
                ))}
                <a
                  href="#contact"
                  className={`price-btn ${plan.featured ? 'price-btn-solid' : 'price-btn-outline'}`}
                >
                  Get Started
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const [ref, visible] = useScrollReveal();
  return (
    <section id="gallery" className="gallery-section" ref={ref}>
      <div className="container">
        <div className="row mb-5">
          <div className="col-lg-6">
            <p className={`section-eyebrow${visible ? ' anim-fadeUp' : ''}`}>Inside IronForge</p>
            <h2 className={`section-title${visible ? ' anim-fadeUp delay-2' : ''}`}>OUR <span>FACILITY</span></h2>
            <div className={`section-divider${visible ? ' anim-fadeUp delay-3' : ''}`} />
          </div>
        </div>
        <div className={`gallery-grid${visible ? ' anim-fadeIn delay-3' : ''}`}>
          {galleryImgs.map((src, i) => (
            <div className="gallery-item" key={i}>
              <img src={src} alt={`Gallery ${i + 1}`} loading="lazy" />
              <div className="gallery-hover">
                <i className="bi bi-zoom-in" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const [ref, visible] = useScrollReveal();
  const [form, setForm] = useState({ name: '', email: '', phone: '', goal: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = e => {
    e.preventDefault();
    setSubmitted(true);
    setForm({ name: '', email: '', phone: '', goal: '', message: '' });
  };

  return (
    <section id="contact" className="contact-section" ref={ref}>
      <div className="container">
        <div className="row mb-5">
          <div className="col-lg-6">
            <p className={`section-eyebrow${visible ? ' anim-fadeUp' : ''}`}>Get in Touch</p>
            <h2 className={`section-title${visible ? ' anim-fadeUp delay-2' : ''}`}>START YOUR <span>JOURNEY</span></h2>
            <div className={`section-divider${visible ? ' anim-fadeUp delay-3' : ''}`} />
            <p className={`section-lead${visible ? ' anim-fadeUp delay-4' : ''}`}>
              Ready to transform? Reach out and our team will help you find the perfect membership or program.
            </p>
          </div>
        </div>

        <div className="row g-5">
          {/* Info Column */}
          <div className={`col-lg-4${visible ? ' anim-slideRight delay-2' : ''}`}>
            <div className="contact-card h-100">
              <div className="mb-4">
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', color: 'var(--white)' }}>
                  IRON<span style={{ color: 'var(--red)' }}>FORGE</span> GYM
                </h3>
                <p style={{ fontSize: '0.85rem', color: 'rgba(245,245,240,0.4)', fontWeight: 300, marginTop: 8 }}>
                  Your premier fitness destination since 2010.
                </p>
              </div>

              {[
                { icon: 'bi-geo-alt-fill', label: 'Address', value: '1400 Iron Street, Fitness District, NY 10001' },
                { icon: 'bi-telephone-fill', label: 'Phone', value: '+1 (212) 555-0182' },
                { icon: 'bi-envelope-fill', label: 'Email', value: 'hello@ironforge.gym' },
                { icon: 'bi-clock-fill', label: 'Hours', value: 'Mon–Fri 5am–11pm  ·  Sat–Sun 7am–9pm' },
              ].map(item => (
                <div className="contact-info-item" key={item.label}>
                  <div className="contact-info-icon">
                    <i className={`bi ${item.icon}`} />
                  </div>
                  <div>
                    <div className="contact-info-label">{item.label}</div>
                    <div className="contact-info-value">{item.value}</div>
                  </div>
                </div>
              ))}

              <div className="mt-4 d-flex gap-2 footer-social">
                {['bi-facebook', 'bi-instagram', 'bi-twitter-x', 'bi-youtube'].map(ic => (
                  <a href="#contact" key={ic} aria-label={ic}><i className={`bi ${ic}`} /></a>
                ))}
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div className={`col-lg-8${visible ? ' anim-slideLeft delay-3' : ''}`}>
            <div className="contact-card">
              {submitted ? (
                <div className="form-success">
                  <i className="bi bi-check-circle-fill" style={{ fontSize: '1.5rem' }} />
                  <div>
                    <strong>Message received!</strong><br />
                    <span style={{ fontSize: '0.85rem', opacity: 0.8 }}>We'll be in touch within 24 hours to get you started.</span>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate>
                  <div className="row g-4">
                    <div className="col-md-6">
                      <label className="form-label-iron">Full Name *</label>
                      <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        className="form-control form-control-iron"
                        placeholder="John Doe"
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label-iron">Email Address *</label>
                      <input
                        type="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        className="form-control form-control-iron"
                        placeholder="john@email.com"
                        required
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label-iron">Phone Number</label>
                      <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        className="form-control form-control-iron"
                        placeholder="+1 (555) 000-0000"
                      />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label-iron">Your Goal</label>
                      <select
                        name="goal"
                        value={form.goal}
                        onChange={handleChange}
                        className="form-control form-control-iron"
                      >
                        <option value="" style={{ background: '#161616' }}>Select a goal…</option>
                        {['Lose Weight', 'Build Muscle', 'Improve Endurance', 'Learn Combat Sports', 'General Fitness', 'Flexibility & Recovery'].map(g => (
                          <option key={g} value={g} style={{ background: '#161616' }}>{g}</option>
                        ))}
                      </select>
                    </div>
                    <div className="col-12">
                      <label className="form-label-iron">Message</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        className="form-control form-control-iron"
                        rows={5}
                        placeholder="Tell us anything you'd like us to know before your first visit…"
                      />
                    </div>
                    <div className="col-12">
                      <button type="submit" className="submit-btn">
                        Send Message <i className="bi bi-send ms-2" />
                      </button>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="row g-4 mb-5">
          <div className="col-lg-4 col-md-6">
            <div className="footer-brand">IRON<span>FORGE</span></div>
            <p className="footer-tagline">
              Forging champions and everyday warriors since 2010. Come as you are. Leave stronger.
            </p>
            <div className="footer-social mt-4">
              {['bi-facebook', 'bi-instagram', 'bi-twitter-x', 'bi-youtube', 'bi-tiktok'].map(ic => (
                <a href="#home" key={ic} aria-label={ic}><i className={`bi ${ic}`} /></a>
              ))}
            </div>
          </div>

          <div className="col-lg-2 col-md-6 offset-lg-1">
            <div className="footer-heading">Programs</div>
            <ul className="footer-links">
              {['Strength Training', 'HIIT & Cardio', 'Boxing & MMA', 'Yoga & Mobility', 'Bodybuilding', 'CrossFit'].map(l => (
                <li key={l}><a href="#programs">{l}</a></li>
              ))}
            </ul>
          </div>

          <div className="col-lg-2 col-md-6">
            <div className="footer-heading">Quick Links</div>
            <ul className="footer-links">
              {[['About Us', '#about'], ['Our Trainers', '#trainers'], ['Membership', '#pricing'], ['Gallery', '#gallery'], ['Contact', '#contact']].map(([l, h]) => (
                <li key={l}><a href={h}>{l}</a></li>
              ))}
            </ul>
          </div>

          <div className="col-lg-3 col-md-6">
            <div className="footer-heading">Newsletter</div>
            <p style={{ fontSize: '0.85rem', fontWeight: 300, color: 'rgba(245,245,240,0.4)', marginBottom: 16, lineHeight: 1.7 }}>
              Get workout tips, class schedules, and member-only offers straight to your inbox.
            </p>
            <div className="d-flex gap-2">
              <input
                type="email"
                className="form-control form-control-iron"
                placeholder="Your email"
                style={{ flex: 1 }}
              />
              <button
                className="submit-btn"
                style={{ padding: '14px 18px', whiteSpace: 'nowrap' }}
              >
                <i className="bi bi-send" />
              </button>
            </div>
          </div>
        </div>

        <div className="footer-bottom d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
          <span>© 2025 IronForge Gym. All rights reserved.</span>
          <div className="d-flex gap-4">
            <a href="#home" style={{ color: 'rgba(245,245,240,0.25)', fontSize: '0.78rem', textDecoration: 'none' }}>Privacy Policy</a>
            <a href="#home" style={{ color: 'rgba(245,245,240,0.25)', fontSize: '0.78rem', textDecoration: 'none' }}>Terms of Use</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ─── APP ───────────────────────────────────────── */

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <MarqueeBand />
        <Programs />
        <About />
        <Trainers />
        <Pricing />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
