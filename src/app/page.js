'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  // 1. Mouse coordinate tracking for cursor glow
  const [mousePos, setMousePos] = useState({ x: -1000, y: -1000 });
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeService, setActiveService] = useState(0);
  const [activeFaq, setActiveFaq] = useState(0);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);

    // Scroll reveal animation observer
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('active');
          }
        });
      },
      { threshold: 0.15 }
    );

    const revealElements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
    revealElements.forEach((el) => observer.observe(el));

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      revealElements.forEach((el) => observer.unobserve(el));
    };
  }, []);

  const toggleFaq = (index) => {
    setActiveFaq(activeFaq === index ? -1 : index);
  };

  return (
    <>
      {/* Cursor Glow */}
      <div
        className="cursor-glow"
        style={{ left: `${mousePos.x}px`, top: `${mousePos.y}px` }}
      />

      {/* Ambient Lights Background */}
      <div className="ambient-glows">
        <div className="glow-orb orb-1"></div>
        <div className="glow-orb orb-2"></div>
        <div className="glow-orb orb-3"></div>
      </div>

      {/* Capsule Navigation Header */}
      <header className={`capsule-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <div className={`capsule-nav-wrapper ${menuOpen ? 'active' : ''}`}>
            
            <a href="#" className="logo-link">
              <img src="/logo.jpg" alt="Oxtrosys Logo" className="logo-img" />
              <span>Oxtrosys</span>
            </a>

            <ul className="nav-left">
              <li><a href="#hero" className="nav-link" onClick={() => setMenuOpen(false)}>About Us</a></li>
              <li><a href="#services" className="nav-link" onClick={() => setMenuOpen(false)}>Services</a></li>
            </ul>

            <ul className="nav-right">
              <li><a href="#projects" className="nav-link" onClick={() => setMenuOpen(false)}>Projects</a></li>
              <li><a href="#testimonials" className="nav-link" onClick={() => setMenuOpen(false)}>Reviews</a></li>
              <li><a href="#contact" className="nav-link" onClick={() => setMenuOpen(false)}>Contact</a></li>
            </ul>

          </div>

          {/* Menu Toggle for Mobile */}
          <div className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
            <span></span>
            <span></span>
            <span></span>
          </div>

        </div>
      </header>

      {/* Hero Section */}
      <section id="hero" className="hero-section-white">
        <div className="container hero-white-grid">
          <div className="hero-white-content">
            
            <div className="sunburst-deco">
              <svg viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="45" fill="none" stroke="var(--primary)" strokeWidth="1.5" strokeDasharray="3,3" />
                <path d="M50 5 L50 95 M5 50 L95 50 M18 18 L82 82 M18 82 L82 18" stroke="var(--primary)" strokeWidth="1" />
              </svg>
            </div>

            <div className="hero-white-badge">
              <span className="star">★</span> 10 Years Experience
            </div>

            <h1 className="hero-white-title">
              Empowering Brands Through <span className="green-highlight">Intelligent</span> Software
            </h1>
            
            <p className="hero-white-desc">
              From custom web development to predictive AI models, we design and build scalable products that drive global growth. Let's create something exceptional together.
            </p>
            
            <a href="#services" className="btn-innovate">
              Innovate Your Brand <span className="arrow">&rarr;</span>
            </a>
          </div>

          {/* Right Curved Graphic Mask */}
          <div className="hero-white-visual">
            <div className="curved-graphic-mask">
              <img src="/hero_visual.png" alt="Oxtrosys AI Visual Mockup" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
            
            {/* Overlay Buttons */}
            <div className="hero-mask-buttons">
              <a href="#contact" className="btn btn-primary">Start Your Project</a>
              <a href="#contact" className="btn btn-secondary text-white">Let's Collaborate</a>
            </div>
          </div>
        </div>
      </section>

      {/* Stat Grid (Black Background) */}
      <section className="stat-grid-section">
        <div className="container stats-four-grid reveal">
          <div className="stat-column">
            <h3>2000+</h3>
            <p>Company Clusters</p>
          </div>
          <div className="stat-column">
            <h3>10+</h3>
            <p>Years Exp.</p>
          </div>
          <div className="stat-column">
            <h3>800+</h3>
            <p>Hours of Digital Code</p>
          </div>
          <div className="stat-column">
            <h3>150M+</h3>
            <p>In Tracked Revenue</p>
          </div>
        </div>
      </section>

      {/* Turning Ideas Into Masterpieces Section */}
      <section className="masterpieces-section">
        <div className="container">
          <div className="masterpieces-header reveal">
            <div className="left-header">
              <h2>Turning Ideas Into Masterpieces</h2>
            </div>
            <div className="right-header">
              <p>
                We may be an agile technology team, but our engineering capability knows no bounds. By staying aligned and working hand-in-hand with our clients, we transform ideas into cutting-edge systems that make a lasting impression.
              </p>
            </div>
          </div>

          {/* Photo Grid Below Header */}
          <div className="masterpieces-photos reveal">
            {/* Photo 1 */}
            <div className="photo-card p-1">
              <div className="card-bg-image" style={{ backgroundImage: "url('/masterpiece_agency.png')" }}></div>
              <div className="card-star-icon">
                <svg viewBox="0 0 24 24" fill="var(--primary)" width="28" height="28">
                  <path d="M12 0L14.5 9.5L24 12L14.5 14.5L12 24L9.5 14.5L0 12L9.5 9.5Z" />
                </svg>
              </div>
              <div className="card-flat-badge">
                <span>A PREMIUM SOFTWARE AGENCY</span>
              </div>
            </div>
            
            {/* Photo 2 */}
            <div className="photo-card p-2">
              <div className="card-bg-image" style={{ backgroundImage: "url('/bengaluru_office.png')" }}></div>
              <div className="card-lightbulb-icon">
                <svg viewBox="0 0 24 24" fill="none" stroke="#FF5C8A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="36" height="36">
                  <path d="M9 18h6M10 22h4" />
                  <path d="M12 2a7 7 0 0 0-7 7c0 2.5 1.5 4.8 3.5 6a4 4 0 0 1 1.5 3h4a4 4 0 0 1 1.5-3c2-1.2 3.5-3.5 3.5-6a7 7 0 0 0-7-7z" />
                  <line x1="12" y1="2" x2="12" y2="0" />
                  <line x1="4.22" y1="4.22" x2="2.81" y2="2.81" />
                  <line x1="2" y1="12" x2="0" y2="12" />
                  <line x1="4.22" y1="19.78" x2="2.81" y2="21.19" />
                  <line x1="19.78" y1="19.78" x2="21.19" y2="21.19" />
                  <line x1="22" y1="12" x2="24" y2="12" />
                  <line x1="19.78" y1="4.22" x2="21.19" y2="2.81" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Services Section (Standard Reference Layout) */}
      <section id="services" style={{ backgroundColor: 'var(--bg)', padding: '100px 0 80px 0' }}>
        <div className="services-container-card reveal">
          
          {/* Far Left Vertical Green Tab */}
          <div className="services-vertical-tab">
            <span>WHAT WE DO</span>
          </div>

          <div className="container" style={{ paddingLeft: '85px' }}>
            <div className="services-inner-layout">
              {/* Column 1: Services List */}
              <div className="services-col-list">
                <h2 className="section-title-highlight">Our <span className="bg-green-box">Services</span></h2>
                <p className="services-subtitle-desc">
                  We offer a range of creative and digital services designed to help your brand stand out.
                </p>
                <div className="services-vertical-list">
                  <div 
                    className={`service-list-item ${activeService === 0 ? 'active' : ''}`} 
                    onMouseEnter={() => setActiveService(0)}
                  >
                    <span className="item-number">01</span>
                    <span className="item-title">UI/UX Design</span>
                    <span className="item-arrow">&rarr;</span>
                  </div>
                  <div 
                    className={`service-list-item ${activeService === 1 ? 'active' : ''}`} 
                    onMouseEnter={() => setActiveService(1)}
                  >
                    <span className="item-number">02</span>
                    <span className="item-title">Web Development</span>
                    <span className="item-arrow">&rarr;</span>
                  </div>
                  <div 
                    className={`service-list-item ${activeService === 2 ? 'active' : ''}`} 
                    onMouseEnter={() => setActiveService(2)}
                  >
                    <span className="item-number">03</span>
                    <span className="item-title">AI & Machine Learning</span>
                    <span className="item-arrow">&rarr;</span>
                  </div>
                  <div 
                    className={`service-list-item ${activeService === 3 ? 'active' : ''}`} 
                    onMouseEnter={() => setActiveService(3)}
                  >
                    <span className="item-number">04</span>
                    <span className="item-title">Cloud Platforms</span>
                    <span className="item-arrow">&rarr;</span>
                  </div>
                </div>
              </div>

              {/* Column 2: Center Photo */}
              <div className="services-col-photo">
                <div className="services-portrait-photo" style={{ backgroundImage: "url('/masterpiece_agency.png')" }}></div>
              </div>

              {/* Column 3: Right Stacked Cards */}
              <div className="services-col-right-cards">
                {/* Top Card: Dark */}
                <div className="service-side-card dark-card">
                  <p>Ever wondered how design magic happens?</p>
                  <a href="#contact" className="side-card-link">
                    <span>See how we work</span>
                    <span className="arrow-circle">&nearr;</span>
                  </a>
                </div>
                
                {/* Bottom Card: Green */}
                <div className="service-side-card green-card">
                  <p>Looking for design experts who can bring your vision to life?</p>
                  <a href="#contact" className="side-card-link dark-text">
                    <span>Meet our expert</span>
                    <span className="arrow-circle-white">&nearr;</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Large Bold Text Divider */}
      <div className="text-divider-marquee">
        <div className="marquee-inner-text">
          Innovate + Inspire + Create
        </div>
        <div style={{ textAlign: 'center', color: 'var(--primary)', fontSize: '24px', marginTop: '-10px' }}>✦</div>
      </div>

      {/* FAQ Accordion Section */}
      <section id="faq" style={{ backgroundColor: 'var(--bg)', padding: '100px 0' }}>
        <div className="container reveal">
          <div className="faq-split-grid">
            
            {/* Left Side Column */}
            <div className="faq-left-col">
              <div className="faq-badge">
                <span className="badge-icon">✦</span>
                <span>Your Questions, Answered</span>
              </div>
              <h2 className="faq-main-title">Frequently <span className="green-highlight">Asked Questions</span></h2>
              <p className="faq-main-desc">
                Oxtrosys is an agile technology partner. We build custom enterprise systems, digital platforms, and AI engines designed to make your business operations faster, simpler, and smarter.
              </p>
              
              {/* Still Have Questions Card */}
              <div className="faq-still-card">
                <h3>Still Have Questions?</h3>
                <p>
                  We understand that every business has unique needs. If there's anything you'd like to clarify about our engineering capabilities, pricing structures, or timelines, our team is here to help.
                </p>
                <a href="#contact" className="btn btn-primary" style={{ alignSelf: 'flex-start' }}>Get In Touch</a>
              </div>
            </div>

            {/* Right Side Column: Accordions */}
            <div className="faq-right-col">
              
              {/* FAQ Item 1 */}
              <div className={`faq-item ${activeFaq === 0 ? 'active' : ''}`} onClick={() => toggleFaq(0)}>
                <div className="faq-header">
                  <h3>What services does Oxtrosys Technologies offer?</h3>
                  <div className="faq-icon-square">
                    <span className="faq-arrow-triangle"></span>
                  </div>
                </div>
                <div className="faq-body" style={{ maxHeight: activeFaq === 0 ? '200px' : '0px' }}>
                  <p>
                    We build custom enterprise software, scalable web architectures (using React, Next.js, and Node.js), mobile applications, cloud platforms (AWS, ECS, Docker), and predictive machine learning models tailored to global businesses.
                  </p>
                </div>
              </div>

              {/* FAQ Item 2 */}
              <div className={`faq-item ${activeFaq === 1 ? 'active' : ''}`} onClick={() => toggleFaq(1)}>
                <div className="faq-header">
                  <h3>How long does a typical software project take?</h3>
                  <div className="faq-icon-square">
                    <span className="faq-arrow-triangle"></span>
                  </div>
                </div>
                <div className="faq-body" style={{ maxHeight: activeFaq === 1 ? '200px' : '0px' }}>
                  <p>
                    Most custom projects take between 4 to 12 weeks from discovery to deployment. We operate in active 2-week sprints, providing you with working design prototypes and live staging links to review progress.
                  </p>
                </div>
              </div>

              {/* FAQ Item 3 */}
              <div className={`faq-item ${activeFaq === 2 ? 'active' : ''}`} onClick={() => toggleFaq(2)}>
                <div className="faq-header">
                  <h3>What is your core engineering technology stack?</h3>
                  <div className="faq-icon-square">
                    <span className="faq-arrow-triangle"></span>
                  </div>
                </div>
                <div className="faq-body" style={{ maxHeight: activeFaq === 2 ? '200px' : '0px' }}>
                  <p>
                    We prioritize scalable, secure, and modern technologies. Our core stack includes React, Next.js, TypeScript, Node.js, Python, PostgreSQL, AWS Cloud Suite, Docker containers, and custom AI API integrations.
                  </p>
                </div>
              </div>

              {/* FAQ Item 4 */}
              <div className={`faq-item ${activeFaq === 3 ? 'active' : ''}`} onClick={() => toggleFaq(3)}>
                <div className="faq-header">
                  <h3>Do you offer post-launch maintenance and support?</h3>
                  <div className="faq-icon-square">
                    <span className="faq-arrow-triangle"></span>
                  </div>
                </div>
                <div className="faq-body" style={{ maxHeight: activeFaq === 3 ? '200px' : '0px' }}>
                  <p>
                    Yes, we provide monthly maintenance SLA packages which cover security patches, cloud scaling optimization, continuous uptime monitoring, database backups, and rapid system updates.
                  </p>
                </div>
              </div>

              {/* FAQ Item 5 */}
              <div className={`faq-item ${activeFaq === 4 ? 'active' : ''}`} onClick={() => toggleFaq(4)}>
                <div className="faq-header">
                  <h3>How do we get started with Oxtrosys?</h3>
                  <div className="faq-icon-square">
                    <span className="faq-arrow-triangle"></span>
                  </div>
                </div>
                <div className="faq-body" style={{ maxHeight: activeFaq === 4 ? '200px' : '0px' }}>
                  <p>
                    Simply enter your email in our contact section below. Our senior solution architect will reach out within 12 hours to schedule a free technical discovery call and map out a proposal roadmap for your team.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects Showcase */}
      <section id="projects" style={{ backgroundColor: 'var(--bg-sec)' }}>
        <div className="container">
          <div className="section-header reveal">
            <span className="section-subtitle">Our Work</span>
            <h2 className="section-title">Enterprise Software Masterpieces</h2>
            <p>Browse our selection of recent projects built with extreme attention to visual details and execution stability.</p>
          </div>

          <div className="projects-container">
            {/* Project 1 */}
            <div className="project-item reveal">
              <div className="project-details">
                <span className="project-num">PROJECT 01</span>
                <h3 className="project-title">Fintech Ledger System</h3>
                <p className="project-desc">
                  High-speed ledger accounting network processing over 12,000 requests per second. Built with zero-downtime database replication, real-time transaction pipelines, and clean audit exports for global compliance auditing.
                </p>
                <div className="project-tags">
                  <span className="project-tag">React.js</span>
                  <span className="project-tag">Go / Gin</span>
                  <span className="project-tag">PostgreSQL</span>
                  <span className="project-tag">Redis</span>
                  <span className="project-tag">AWS ECS</span>
                </div>
                <a href="#contact" className="btn btn-primary project-btn">Start Your Project</a>
              </div>

              <div className="project-visual">
                <div className="mockup-laptop">
                  <div className="laptop-screen">
                    <div className="screen-content">
                      <img src="/bengaluru_office.png" alt="Fintech system screenshot" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  </div>
                  <div className="laptop-base"></div>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="project-item reveal">
              <div className="project-details">
                <span className="project-num">PROJECT 02</span>
                <h3 className="project-title">AI Logistic Tracker</h3>
                <p className="project-desc">
                  High-concurrency global supply tracking platform. Handles vessel routing schedules, custom border clearance data logs, automated warehouse schedules, and predicts shipping bottlenecks using custom neural models.
                </p>
                <div className="project-tags">
                  <span className="project-tag">Node.js</span>
                  <span className="project-tag">AWS ECS</span>
                  <span className="project-tag">Docker</span>
                  <span className="project-tag">Express</span>
                  <span className="project-tag">Claude AI</span>
                </div>
                <a href="#contact" className="btn btn-primary project-btn">Start Your Project</a>
              </div>

              <div className="project-visual">
                <div className="mockup-laptop">
                  <div className="laptop-screen">
                    <div className="screen-content">
                      <img src="/masterpiece_agency.png" alt="Logistics system screenshot" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    </div>
                  </div>
                  <div className="laptop-base"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Client Testimonials Section */}
      <section id="testimonials">
        <div className="container">
          <div className="section-header reveal">
            <span className="section-subtitle">Reviews</span>
            <h2 className="section-title">What Our Customers Say</h2>
            <p>Discover how Oxtrosys Technologies has accelerated development cycles and scaled software capacity for global firms.</p>
          </div>

          <div className="testimonials-grid reveal">
            {/* Card 1 */}
            <div className="testimonial-card glass-card">
              <div className="testimonial-card-header">
                <div className="testimonial-avatar">SR</div>
                <div className="testimonial-info">
                  <h4>Sarah Ryland</h4>
                  <span>CTO, LogixCorp Global</span>
                </div>
              </div>
              <div className="testimonial-rating">
                &#9733;&#9733;&#9733;&#9733;&#9733;
              </div>
              <p className="testimonial-quote">
                "Oxtrosys Technologies helped us rewrite our logistics core. Their engineering team worked extremely fast, and the dashboards they designed wowed our executive board immediately. We saw a 40% reduction in server latencies."
              </p>
            </div>

            {/* Card 2 */}
            <div className="testimonial-card glass-card">
              <div className="testimonial-card-header">
                <div className="testimonial-avatar">MV</div>
                <div className="testimonial-info">
                  <h4>Marcus Vance</h4>
                  <span>VP Product, Axion Ventures</span>
                </div>
              </div>
              <div className="testimonial-rating">
                &#9733;&#9733;&#9733;&#9733;&#9733;
              </div>
              <p className="testimonial-quote">
                "Their AI development capabilities are world-class. They built a custom LLM fine-tuning architecture for our customer support database. Our automation rates spiked from 25% to 75% within two months."
              </p>
            </div>

            {/* Card 3 */}
            <div className="testimonial-card glass-card">
              <div className="testimonial-card-header">
                <div className="testimonial-avatar">DJ</div>
                <div className="testimonial-info">
                  <h4>David Johnson</h4>
                  <span>Software Engineer, Axion Ventures</span>
                </div>
              </div>
              <div className="testimonial-rating">
                &#9733;&#9733;&#9733;&#9733;&#9733;
              </div>
              <p className="testimonial-quote">
                "I appreciate the security features of their cloud architecture. They audited our APIs, integrated end-to-end encryption, and automated compliance, giving our team complete peace of mind."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Running Marquee Row */}
      <div className="marquee-running-bar">
        <div className="marquee-running-content">
          <span>UX Design &bull; App Design &bull; Dashboard Mockups &bull; Wireframes &bull; User Research &bull; UI Engineering &bull; </span>
          <span>UX Design &bull; App Design &bull; Dashboard Mockups &bull; Wireframes &bull; User Research &bull; UI Engineering &bull; </span>
        </div>
      </div>

      {/* Get in Touch Today Section */}
      <section id="contact">
        <div className="container contact-split-grid">
          {/* Left side: Form */}
          <div className="contact-split-form reveal-left">
            <h2 className="section-title" style={{ fontSize: '42px', marginBottom: '15px' }}>Get in Touch Today!</h2>
            <p style={{ marginBottom: '35px' }}>Contact our senior consultants to schedule an architectural review and receive a clear proposal for your project.</p>
            
            <form className="contact-email-form" onSubmit={(e) => { e.preventDefault(); alert('Thank you! Our team will contact you within 12 hours.'); e.target.reset(); }} style={{ display: 'flex', gap: '12px', width: '100%', maxWidth: '500px' }}>
              <input type="email" className="form-control" placeholder="Enter your email" required style={{ flex: 1, borderRadius: '30px', padding: '16px 24px', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--card-border)', color: '#FFF' }} />
              <button type="submit" className="btn btn-primary" style={{ padding: '0 35px', borderRadius: '30px' }}>Submit</button>
            </form>
          </div>

          {/* Right side: Professional Photo Mockup */}
          <div className="contact-split-visual reveal-right">
            <div className="contact-professional-mask" style={{ backgroundImage: "url('/bengaluru_office.png')", backgroundSize: 'cover', backgroundPosition: 'center' }}>
              <div style={{ position: 'absolute', bottom: '20px', left: '20px', background: 'rgba(16,16,16,0.85)', backdropFilter: 'blur(8px)', padding: '12px 20px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div style={{ fontSize: '12px', fontWeight: '600', color: 'var(--primary)' }}>Oxtrosys Technologies</div>
                <div style={{ fontSize: '9px', color: '#aaa' }}>System Integration Advisor</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="neon-green-footer">
        <div className="container footer-grid-green">
          <div className="footer-about-green">
            <a href="#" className="logo-link dark-theme-text">
              <span style={{ fontWeight: 900, fontSize: '24px' }}>Oxtrosys</span>
            </a>
            <p>
              World-class engineering models, machine learning architectures, and modern application solutions designed for leading global enterprises.
            </p>
          </div>

          <div className="footer-column-green">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">UI/UX Design</a></li>
              <li><a href="#services">Web Development</a></li>
              <li><a href="#services">AI & Machine Learning</a></li>
              <li><a href="#services">Cloud Platforms</a></li>
            </ul>
          </div>

          <div className="footer-column-green">
            <h4>Company</h4>
            <ul>
              <li><a href="#hero">About Us</a></li>
              <li><a href="#projects">Our Work</a></li>
              <li><a href="#testimonials">Reviews</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
        </div>

        <div className="container footer-bottom-green">
          <p className="copyright-green">
            &copy; {new Date().getFullYear()} Oxtrosys Technologies. All rights reserved.
          </p>
          <div className="footer-bottom-links-green">
            <a href="#contact">Privacy Policy</a>
            <a href="#contact">Terms of Service</a>
          </div>
        </div>
      </footer>
    </>
  );
}
