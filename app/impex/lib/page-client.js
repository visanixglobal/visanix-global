"use client";
import Link from 'next/link';
import { useState, useEffect } from 'react';

export default function ImpexHome() {
  const rotatingTexts = ["Cotton Terry Towels", "Microfiber Textiles", "Automotive Cleaning", "Hospitality Supply"];
  const slideImages = [
    "/towel1.jpeg",
    "/images.jpeg",
    "/images (1).jpeg",
    "/images (2).jpeg",
    "/images (3).jpeg",
    "/images (4).jpeg",
  ];
  
  const [textIndex, setTextIndex] = useState(0);
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const textTimer = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % rotatingTexts.length);
    }, 3000);

    const slideTimer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % slideImages.length);
    }, 4000);

    return () => {
      clearInterval(textTimer);
      clearInterval(slideTimer);
    };
  }, []);

  const cottonCategories = [
    { icon: '🛁', title: 'Cotton Bath Towels', desc: 'Premium cotton terry bath towels sourced from our Indian supplier network. Standard hospitality and retail sizes.' },
    { icon: '🏨', title: 'Hotel & Hospitality Towels', desc: 'Commercial-grade cotton terry towels for hotels, resorts, and hospitality businesses. Bulk supply available.' },
    { icon: '🤲', title: 'Cotton Hand & Face Towels', desc: 'Cotton terry hand towels and face towels in multiple sizes. Ideal for wholesale and institutional use.' },
  ];

  const microfiberCategories = [
    { icon: '🚗', title: 'Automotive Cleaning Towels', desc: 'Coral fleece, twisted-loop, and dual-pile microfiber towels for car detailing and automotive applications.' },
    { icon: '🏠', title: 'Household Cleaning Textiles', desc: 'General-purpose microfiber cloths, waffle towels, tear-away rolls, and specialized cleaning fabrics.' },
    { icon: '🧘', title: 'Sports & Bath Towels', desc: 'Microfiber sports towels, gym towels, travel towels, and quick-dry bath towels. Available on enquiry.' },
  ];

  return (
    <div>
      {/* Hero */}
      <section style={{ minHeight: '88vh', background: 'var(--primary)', color: 'white', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative', overflow: 'hidden', textAlign: 'center' }}>
        {/* Background Images - Rotating */}
        {slideImages.map((bgImg, idx) => (
          <div key={idx} style={{
            position: 'absolute',
            top: 0, left: 0, width: '100%', height: '100%',
            backgroundImage: `url("${bgImg}")`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            opacity: idx === slideIndex ? 0.55 : 0,
            filter: 'grayscale(40%) brightness(0.5) blur(0.5px)',
            zIndex: 1,
            transition: 'opacity 1.2s ease-in-out'
          }}></div>
        ))}

        <style jsx>{`
          .hero-inner { padding: 160px 0 60px; width: 100%; position: relative; z-index: 10; }
          .hero-stats { width: 100%; position: relative; z-index: 4; padding: 40px 0 48px; border-top: 1px solid rgba(255,255,255,0.08); margin-top: 48px; }
          .hero-stats-row { display: flex; justify-content: center; gap: 4rem; opacity: 0.7; max-width: 800px; margin: 0 auto; flex-wrap: wrap; }
          @media (max-width: 768px) {
            .hero-inner { padding: 120px 0 40px; }
            .hero-stats { margin-top: 32px; padding: 24px 0 32px; }
            .hero-stats-row { gap: 2rem; }
          }
          @media (max-width: 480px) {
            .hero-inner { padding: 100px 0 32px; }
            .hero-stats-row { gap: 1.5rem; }
          }
        `}</style>
        
        <div style={{ position: 'absolute', top: '20%', left: '10%', width: 'min(500px,80vw)', height: 'min(500px,80vw)', background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 70%)', filter: 'blur(100px)', opacity: 0.2, zIndex: 2, pointerEvents: 'none' }} />

        <div className="container hero-inner">
          <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(232,160,0,0.12)', border: '1px solid rgba(232,160,0,0.3)', borderRadius: '100px', padding: '6px 18px', marginBottom: '2rem' }}>
              <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} />
              <span style={{ color: 'var(--accent)', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '3px', fontSize: '0.65rem' }}>A Division of Visanix Global</span>
            </div>

            <h1 style={{ color: 'white', fontSize: 'clamp(2rem, 6vw, 4.5rem)', marginBottom: '1.5rem', lineHeight: '1.1', letterSpacing: '-0.03em' }}>
              Towels & Cleaning Textiles<br />
              <div style={{ height: '1.4em', overflow: 'hidden', paddingBottom: '0.2em', marginTop: '0.5rem' }}>
                <span key={textIndex} className="gradient-text rotate-text-enter" style={{ display: 'inline-block', paddingBottom: '0.1em' }}>
                  {rotatingTexts[textIndex]}
                </span>
              </div>
              <span style={{ fontSize: 'clamp(1.6rem, 5vw, 3.5rem)' }}>Bulk Supply Across India</span>
            </h1>

            <p style={{ fontSize: 'clamp(1rem, 2.5vw, 1.2rem)', color: 'rgba(255,255,255,0.9)', lineHeight: '1.7', maxWidth: '800px', margin: '0 auto 2.5rem', fontFamily: 'var(--font-outfit), sans-serif', fontWeight: '500' }}>
              Visanix Impex specialises in the bulk sourcing and supply of{' '}
              <strong style={{ color: 'var(--accent)', fontWeight: '800' }}>cotton terry towels, microfiber towels and specialised cleaning textiles</strong>{' '}
              for wholesale, hospitality, automotive and institutional applications.
            </p>

            <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', alignItems: 'center', flexWrap: 'wrap' }}>
              <Link href="/impex/products" className="btn btn-primary" style={{ padding: '1.1rem 2.5rem' }}>Explore Our Products</Link>
              <Link href="/impex/contact" style={{ color: 'white', fontWeight: '800', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '1.5px', display: 'flex', alignItems: 'center', gap: '0.75rem', borderBottom: '1px solid rgba(232,160,0,0.3)', paddingBottom: '4px', paddingTop: '4px', minHeight: '44px' }}>
                Request Bulk Quotation <span style={{ color: 'var(--accent)', fontSize: '1.2rem' }}>→</span>
              </Link>
            </div>
          </div>

          {/* Stats — now in flow, not absolute */}
          <div className="hero-stats">
            <div className="hero-stats-row">
              {[{ val: 'Established', label: 'Indian Sourcing' }, { val: 'Bulk', label: 'Supply Partner' }, { val: 'Pan-India', label: 'Distribution' }].map((s, i) => (
                <div key={i} style={{ textAlign: 'center' }}>
                  <div style={{ fontSize: '1.4rem', fontWeight: '800', color: 'white' }}>{s.val}</div>
                  <div style={{ fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '2px', color: 'var(--accent)', fontWeight: '700', marginTop: '4px' }}>{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Cotton Terry Division */}
      <section className="section-padding" style={{ background: 'var(--bg-light)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <span style={{ color: 'var(--accent)', fontWeight: '800', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '2px' }}>Product Division 1</span>
            <h2 style={{ fontSize: '3rem', marginTop: '1rem' }}>Cotton Terry <span style={{ color: 'var(--secondary)' }}>Towels.</span></h2>
            <p style={{ maxWidth: '700px', margin: '1.5rem auto 0', fontSize: '1.1rem', lineHeight: '1.7', fontFamily: 'var(--font-outfit), sans-serif' }}>
              Our established Indian-sourced cotton towel portfolio serving hospitality, wholesale, retail, and institutional customers.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {cottonCategories.map((cat, i) => (
              <div key={i} className="glass-card" style={{ padding: '3rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>{cat.icon}</div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{cat.title}</h3>
                <p style={{ fontSize: '0.95rem', lineHeight: '1.7', color: 'var(--text-muted)', marginBottom: '2rem', fontFamily: 'var(--font-outfit), sans-serif' }}>{cat.desc}</p>
                <Link href="/impex/products" style={{ fontWeight: '800', color: 'var(--primary)', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  View Products <span style={{ color: 'var(--accent)' }}>→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Microfiber Division */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <span style={{ color: 'var(--accent)', fontWeight: '800', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '2px' }}>Product Division 2</span>
            <h2 style={{ fontSize: '3rem', marginTop: '1rem' }}>Microfiber Towels & <span style={{ color: 'var(--secondary)' }}>Cleaning Textiles.</span></h2>
            <p style={{ maxWidth: '700px', margin: '1.5rem auto 0', fontSize: '1.1rem', lineHeight: '1.7', fontFamily: 'var(--font-outfit), sans-serif' }}>
              Comprehensive microfiber portfolio sourced through domestic and international manufacturing partners.
            </p>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
            {microfiberCategories.map((cat, i) => (
              <div key={i} className="glass-card" style={{ padding: '3rem' }}>
                <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>{cat.icon}</div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{cat.title}</h3>
                <p style={{ fontSize: '0.95rem', lineHeight: '1.7', color: 'var(--text-muted)', marginBottom: '2rem', fontFamily: 'var(--font-outfit), sans-serif' }}>{cat.desc}</p>
                <Link href="/impex/products" style={{ fontWeight: '800', color: 'var(--primary)', textTransform: 'uppercase', fontSize: '0.7rem', letterSpacing: '1px', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  View Products <span style={{ color: 'var(--accent)' }}>→</span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="section-padding" style={{ background: 'var(--bg-light)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <span style={{ color: 'var(--accent)', fontWeight: '800', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '2px' }}>Applications</span>
            <h2 style={{ fontSize: '3rem', marginTop: '1rem' }}>Industries We <span style={{ color: 'var(--secondary)' }}>Serve.</span></h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
            {[
              { icon: '🏨', title: 'Hospitality & Hotels', desc: 'Commercial-grade towels for hotels, resorts, and hospitality businesses.' },
              { icon: '🚗', title: 'Automotive Cleaning', desc: 'Professional microfiber towels for car detailing and automotive care.' },
              { icon: '🏠', title: 'Household & Kitchen', desc: 'Cleaning textiles for household, kitchen, and domestic applications.' },
              { icon: '📦', title: 'Wholesale & Distribution', desc: 'Bulk supply for wholesalers, distributors, and retail businesses.' },
              { icon: '💪', title: 'Sports & Fitness', desc: 'Quick-dry towels for gyms, sports facilities, and fitness centers.' },
              { icon: '🏢', title: 'Institutional & Commercial', desc: 'Bulk textile supply for institutions and commercial cleaning companies.' },
            ].map((app, i) => (
              <div key={i} className="glass-card" style={{ padding: '2.5rem', textAlign: 'center', background: 'white' }}>
                <div style={{ width: '80px', height: '80px', background: 'var(--bg-light)', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', margin: '0 auto 1.5rem', border: '1px solid var(--border)' }}>{app.icon}</div>
                <h3 style={{ fontSize: '1.3rem', marginBottom: '1rem' }}>{app.title}</h3>
                <p style={{ fontSize: '0.9rem', fontFamily: 'var(--font-outfit), sans-serif', lineHeight: '1.7', color: 'var(--text-muted)' }}>{app.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Visanix Impex */}
      <section className="section-padding" style={{ background: 'white' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
            <span style={{ color: 'var(--accent)', fontWeight: '800', textTransform: 'uppercase', fontSize: '0.75rem', letterSpacing: '2px' }}>Why Partner With Us</span>
            <h2 style={{ fontSize: '3rem', marginTop: '1rem' }}>The Visanix Impex <span style={{ color: 'var(--secondary)' }}>Advantage.</span></h2>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {[
              { icon: '🏭', title: 'Established Sourcing Network', desc: 'Indian cotton terry towel network and expanding international microfiber sourcing base delivering consistent quality and competitive pricing.' },
              { icon: '📦', title: 'Bulk Supply Capability', desc: 'Serving wholesalers, distributors, hospitality chains, and institutional buyers. Flexible order sizes and reliable supply chain management.' },
              { icon: '🛡️', title: 'B2B Focus', desc: 'Professional B2B supply partner with expertise in bulk orders, specifications management, and application-specific requirements.' },
            ].map((feat, i) => (
              <div key={i} className="glass-card" style={{ padding: '3.5rem 2.5rem', textAlign: 'center', background: 'var(--bg-light)' }}>
                <div style={{ width: '80px', height: '80px', background: 'white', borderRadius: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', margin: '0 auto 2.5rem', border: '1px solid var(--border)' }}>{feat.icon}</div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1.25rem' }}>{feat.title}</h3>
                <p style={{ fontSize: '0.95rem', fontFamily: 'var(--font-outfit), sans-serif', lineHeight: '1.7', opacity: 0.8 }}>{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding" style={{ background: 'var(--primary)', color: 'white', textAlign: 'center', position: 'relative', overflow: 'hidden' }}>
        <div style={{ position: 'absolute', inset: 0, background: 'var(--accent-glow)', opacity: 0.08, pointerEvents: 'none' }} />
        <div className="container" style={{ position: 'relative', zIndex: 5, maxWidth: '800px', margin: '0 auto' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.6rem', marginBottom: '1.5rem' }}>
            <span style={{ height: '1px', width: '24px', background: 'var(--accent)' }} />
            <span style={{ color: 'var(--accent)', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '3px', fontSize: '0.7rem' }}>Visanix Impex · A Division of Visanix Global</span>
            <span style={{ height: '1px', width: '24px', background: 'var(--accent)' }} />
          </div>
          <h2 style={{ color: 'white', fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: '1.5rem' }}>
            Ready to place a <span style={{ color: 'var(--accent)' }}>bulk order?</span>
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: '1.1rem', marginBottom: '3rem', lineHeight: '1.7', fontFamily: 'var(--font-outfit), sans-serif' }}>
            Contact our team for bulk pricing, product specifications, and supply availability.
          </p>
          <div style={{ display: 'flex', gap: '2rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link href="/impex/contact" className="btn btn-primary" style={{ padding: '1.2rem 3.5rem' }}>Request Quotation</Link>
            <Link href="/impex/products" className="btn btn-outline" style={{ padding: '1.2rem 3.5rem', borderColor: 'white', color: 'white' }}
              onMouseEnter={e => { e.currentTarget.style.background = 'white'; e.currentTarget.style.color = 'var(--primary)'; }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'white'; }}>
              View Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
