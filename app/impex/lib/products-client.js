"use client";
import { useState } from 'react';
import Link from 'next/link';

const categories = {
  cotton: {
    label: 'Cotton Terry Towels',
    description: 'Indian-sourced cotton terry towels for hospitality, wholesale, retail, and institutional applications.',
    products: [
      { 
        title: 'Cotton Bath Towels', 
        sizes: 'Available specifications on enquiry', 
        gsm: 'Various GSM options', 
        material: 'Cotton terry', 
        use: 'Hotels, hospitality, retail, household', 
        tag: 'Established Range',
        blends: 'Available blend ratios on enquiry'
      },
      { 
        title: 'Cotton Bath Sheets', 
        sizes: 'Large bath sheet sizes', 
        gsm: 'Premium weight options', 
        material: 'Cotton terry', 
        use: 'Premium hospitality, resorts, luxury retail', 
        tag: 'Premium',
        blends: 'Available on enquiry'
      },
      { 
        title: 'Cotton Hand Towels', 
        sizes: 'Standard hand towel dimensions', 
        gsm: 'Commercial grade', 
        material: 'Cotton terry', 
        use: 'Hospitality, commercial facilities, retail', 
        tag: 'Standard',
        blends: 'Various options available'
      },
      { 
        title: 'Cotton Face Towels', 
        sizes: 'Compact face towel sizes', 
        gsm: 'Light to medium weight', 
        material: 'Cotton terry', 
        use: 'Household, hospitality, gym, spa', 
        tag: 'Versatile',
        blends: 'Available on enquiry'
      },
      { 
        title: 'Hotel & Hospitality Towels', 
        sizes: 'Commercial specifications', 
        gsm: 'Hospitality-grade GSM', 
        material: 'Cotton terry', 
        use: 'Hotels, resorts, service apartments', 
        tag: 'Commercial Grade',
        blends: 'Customisable specifications'
      },
      { 
        title: 'Cotton Kitchen Towels', 
        sizes: 'Kitchen-appropriate dimensions', 
        gsm: 'Light to medium weight', 
        material: 'Cotton terry', 
        use: 'Kitchen, household, foodservice', 
        tag: 'Household',
        blends: 'Various options'
      },
    ],
  },
  automotive: {
    label: 'Microfiber Automotive Towels',
    description: 'High-performance microfiber towels for automotive detailing, car washing, and professional cleaning.',
    products: [
      { 
        title: 'Microfiber Coral Fleece Towels', 
        sizes: 'Available specifications on enquiry', 
        gsm: 'High GSM options', 
        material: 'Microfiber coral fleece', 
        use: 'Car drying, general detailing, polishing', 
        tag: 'Popular',
        construction: 'Coral fleece fabric construction'
      },
      { 
        title: 'Microfiber Twisted-Loop Drying Towels', 
        sizes: 'Large drying towel sizes', 
        gsm: 'Premium absorbency GSM', 
        material: 'Twisted-loop microfiber', 
        use: 'Professional car drying, water absorption', 
        tag: 'Professional Grade',
        construction: 'Twisted-loop construction'
      },
      { 
        title: 'Dual-Pile Microfiber Towels', 
        sizes: 'Available dimensions on enquiry', 
        gsm: 'Varied GSM specifications', 
        material: 'Long-short dual-pile microfiber', 
        use: 'Multi-purpose detailing, cleaning', 
        tag: 'Versatile',
        construction: 'Dual-pile / Long-short construction'
      },
      { 
        title: 'General-Purpose Automotive Towels', 
        sizes: 'Standard automotive sizes', 
        gsm: 'Medium to high GSM', 
        material: 'Microfiber', 
        use: 'Car cleaning, interior detailing', 
        tag: 'General Use',
        construction: 'Standard microfiber weave'
      },
      { 
        title: 'Microfiber Glass-Cleaning Cloths', 
        sizes: 'Compact cleaning cloth sizes', 
        gsm: 'Light to medium weight', 
        material: 'Fine microfiber', 
        use: 'Glass, mirrors, windshield cleaning', 
        tag: 'Lint-Free',
        construction: 'Fine weave construction'
      },
    ],
  },
  household: {
    label: 'Microfiber Household & Kitchen',
    description: 'Microfiber cleaning textiles for household, kitchen, and general cleaning applications.',
    products: [
      { 
        title: 'General-Purpose Microfiber Towels', 
        sizes: 'Various household sizes', 
        gsm: 'Light to medium GSM', 
        material: 'Microfiber', 
        use: 'Household cleaning, kitchen, dusting', 
        tag: 'Multi-Purpose',
        construction: 'Standard microfiber'
      },
      { 
        title: 'Microfiber Waffle / Lattice Towels', 
        sizes: 'Available on enquiry', 
        gsm: 'Medium weight', 
        material: 'Waffle weave microfiber', 
        use: 'Kitchen drying, glass cleaning, polishing', 
        tag: 'Absorbent',
        construction: 'Waffle / lattice weave'
      },
      { 
        title: 'Tear-Away Microfiber Cleaning Rolls', 
        sizes: 'Roll format specifications on enquiry', 
        gsm: 'Commercial grade', 
        material: 'Microfiber tear-away', 
        use: 'Commercial cleaning, foodservice, industrial', 
        tag: 'Commercial',
        construction: 'Perforated roll format'
      },
      { 
        title: 'Microfiber Kitchen Towels', 
        sizes: 'Kitchen-appropriate dimensions', 
        gsm: 'Light to medium GSM', 
        material: 'Microfiber', 
        use: 'Kitchen drying, cleaning, wiping', 
        tag: 'Kitchen Use',
        construction: 'Standard microfiber'
      },
      { 
        title: 'Specialised Microfiber Cleaning Fabrics', 
        sizes: 'Available specifications on enquiry', 
        gsm: 'Varied by application', 
        material: 'Specialised microfiber', 
        use: 'Professional cleaning, industrial applications', 
        tag: 'Professional',
        construction: 'Application-specific constructions'
      },
    ],
  },
  sports: {
    label: 'Microfiber Bath & Sports Towels',
    description: 'Quick-dry microfiber towels for sports, fitness, travel, and bath applications.',
    products: [
      { 
        title: 'Microfiber Sports Towels', 
        sizes: 'Available specifications on enquiry', 
        gsm: 'Light to medium weight', 
        material: 'Quick-dry microfiber', 
        use: 'Sports, gym, fitness, training', 
        tag: 'Available on Enquiry',
        construction: 'Quick-dry construction'
      },
      { 
        title: 'Microfiber Gym Towels', 
        sizes: 'Gym-appropriate sizes', 
        gsm: 'Lightweight GSM', 
        material: 'Microfiber', 
        use: 'Gym, fitness centers, yoga', 
        tag: 'Available on Enquiry',
        construction: 'Compact quick-dry'
      },
      { 
        title: 'Microfiber Bath Towels', 
        sizes: 'Bath towel dimensions', 
        gsm: 'Medium to high GSM', 
        material: 'Absorbent microfiber', 
        use: 'Bath, travel, hospitality', 
        tag: 'Available on Enquiry',
        construction: 'Absorbent microfiber weave'
      },
      { 
        title: 'Hair-Drying Towels', 
        sizes: 'Compact wrap sizes', 
        gsm: 'Light to medium weight', 
        material: 'Fast-absorbing microfiber', 
        use: 'Hair drying, salon, household', 
        tag: 'Available on Enquiry',
        construction: 'Fast-absorb construction'
      },
      { 
        title: 'Travel Towels', 
        sizes: 'Compact travel dimensions', 
        gsm: 'Lightweight GSM', 
        material: 'Quick-dry microfiber', 
        use: 'Travel, camping, backpacking', 
        tag: 'Available on Enquiry',
        construction: 'Ultra-compact quick-dry'
      },
    ],
  },
};

export default function ImpexProducts() {
  const [activeCategory, setActiveCategory] = useState('cotton');
  const current = categories[activeCategory];

  return (
    <div className="reveal">
      {/* Hero */}
      <section style={{ padding: 'clamp(100px, 15vw, 180px) 0 80px', background: 'linear-gradient(135deg, var(--primary) 0%, #0a1b3d 100%)', color: 'white', position: 'relative', overflow: 'hidden' }}>
        <div className="bg-dots" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }} />
        <div className="container" style={{ position: 'relative', zIndex: 2 }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', background: 'rgba(232,160,0,0.12)', border: '1px solid rgba(232,160,0,0.3)', borderRadius: '100px', padding: '5px 16px', marginBottom: '1.5rem' }}>
            <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: 'var(--accent)', display: 'inline-block' }} />
            <span style={{ color: 'var(--accent)', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '3px', fontSize: '0.6rem' }}>A Division of Visanix Global</span>
          </div>
          <h1 style={{ color: 'white', fontSize: 'clamp(2.5rem, 5vw, 4rem)', marginTop: '0.5rem', marginBottom: '1.5rem' }}>
            Product <span className="gradient-text">Catalogue</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.8)', maxWidth: '700px', fontSize: '1.1rem', lineHeight: '1.7', fontFamily: 'var(--font-outfit), sans-serif' }}>
            Cotton terry towels, microfiber automotive towels, household cleaning textiles, and sports towels — bulk supply across India through our established sourcing network.
          </p>
        </div>
      </section>

      {/* Layout */}
      <section style={{ display: 'flex', flexDirection: 'row', minHeight: '80vh', background: 'var(--bg-light)' }}>
        <style jsx>{`
          .impex-layout { display: flex; flex-direction: row; }
          .impex-sidebar { width: 320px; min-width: 0; background: white; border-right: 1px solid var(--border); padding: 3rem 0; position: sticky; top: 136px; height: fit-content; }
          .impex-content { flex: 1; min-width: 0; padding: 3rem; }
          @media (max-width: 1024px) {
            .impex-layout { flex-direction: column; }
            .impex-sidebar { width: 100%; border-right: none; border-bottom: 1px solid var(--border); padding: 2rem 1.5rem; position: static; }
            .impex-sidebar-btns { display: flex !important; flex-direction: row !important; overflow-x: auto; gap: 0.75rem !important; padding-bottom: 0.5rem; }
            .impex-sidebar-btns button { white-space: nowrap !important; min-width: fit-content !important; }
            .impex-content { padding: 2rem 1rem; }
          }
        `}</style>

        <div className="impex-layout" style={{ display: 'flex', width: '100%' }}>
          {/* Sidebar */}
          <aside className="impex-sidebar">
            <div style={{ padding: '0 2rem' }}>
              <h4 style={{ fontSize: '0.7rem', textTransform: 'uppercase', color: 'var(--text-muted)', letterSpacing: '2px', marginBottom: '1.5rem' }}>Product Categories</h4>
              <div className="impex-sidebar-btns" style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {Object.entries(categories).map(([key, cat]) => (
                  <button 
                    key={key} 
                    onClick={() => setActiveCategory(key)} 
                    style={{ 
                      padding: '1rem 1.5rem', 
                      textAlign: 'left', 
                      background: activeCategory === key ? 'var(--primary)' : 'transparent', 
                      color: activeCategory === key ? 'var(--accent)' : 'var(--text-main)', 
                      border: 'none', 
                      borderRadius: '8px', 
                      fontWeight: '700', 
                      cursor: 'pointer', 
                      transition: 'var(--transition)', 
                      fontSize: '0.9rem', 
                      whiteSpace: 'normal',
                      lineHeight: '1.4',
                      wordWrap: 'break-word'
                    }}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>
          </aside>

          {/* Content */}
          <main className="impex-content">
            <div style={{ marginBottom: '3rem' }}>
              <h2 style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}>{current.label}</h2>
              <p style={{ color: 'var(--text-muted)', marginTop: '0.75rem', fontSize: '1.05rem', lineHeight: '1.7', fontFamily: 'var(--font-outfit), sans-serif', maxWidth: '800px' }}>
                {current.description}
              </p>
              <div style={{ marginTop: '1.5rem', padding: '1rem 1.5rem', background: 'rgba(232,160,0,0.08)', border: '1px solid rgba(232,160,0,0.2)', borderRadius: '12px', fontSize: '0.9rem', color: 'var(--text-main)', fontFamily: 'var(--font-outfit), sans-serif' }}>
                <strong>Note:</strong> Product categories shown represent our sourcing portfolio. Contact us for specific availability, MOQ, specifications, and bulk pricing.
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {current.products.map((product, i) => (
                <div key={i} className="glass-card" style={{ background: 'white', padding: 0, border: '1px solid var(--border)' }}>
                  <div style={{ padding: '2rem', display: 'flex', alignItems: 'flex-start', gap: '1.5rem', borderBottom: '1px solid var(--border)', flexWrap: 'wrap' }}>
                    <div style={{ flex: 1 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap', marginBottom: '0.75rem' }}>
                        <h3 style={{ fontSize: '1.3rem', margin: 0 }}>{product.title}</h3>
                        <span style={{ fontSize: '0.6rem', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px', padding: '4px 10px', borderRadius: '4px', background: 'rgba(232,160,0,0.12)', color: 'var(--accent)', fontFamily: 'var(--font-outfit), sans-serif' }}>
                          {product.tag}
                        </span>
                      </div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', fontFamily: 'var(--font-outfit), sans-serif', lineHeight: '1.8' }}>
                        <div style={{ marginBottom: '0.5rem' }}>
                          <strong style={{ color: 'var(--text-main)' }}>Material:</strong> {product.material}
                        </div>
                        {product.construction && (
                          <div style={{ marginBottom: '0.5rem' }}>
                            <strong style={{ color: 'var(--text-main)' }}>Construction:</strong> {product.construction}
                          </div>
                        )}
                        {product.blends && (
                          <div style={{ marginBottom: '0.5rem' }}>
                            <strong style={{ color: 'var(--text-main)' }}>Blend Options:</strong> {product.blends}
                          </div>
                        )}
                        <div style={{ marginBottom: '0.5rem' }}>
                          <strong style={{ color: 'var(--text-main)' }}>GSM:</strong> {product.gsm}
                        </div>
                        <div style={{ marginBottom: '0.5rem' }}>
                          <strong style={{ color: 'var(--text-main)' }}>Dimensions:</strong> {product.sizes}
                        </div>
                        <div>
                          <strong style={{ color: 'var(--text-main)' }}>Application:</strong> {product.use}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div style={{ padding: '1.5rem 2rem', display: 'flex', gap: '1.5rem', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', background: 'var(--bg-light)' }}>
                    <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)', fontFamily: 'var(--font-outfit), sans-serif' }}>
                      Contact us for detailed specifications, available colours, packaging options, and MOQ.
                    </div>
                    <Link href="/impex/contact" className="btn btn-primary" style={{ padding: '0.75rem 2rem', fontSize: '0.7rem' }}>
                      Enquire About This Product
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            {/* Custom order card */}
            <div className="glass-card" style={{ background: 'var(--primary)', color: 'white', textAlign: 'center', padding: '4rem 2rem', border: 'none', marginTop: '3rem' }}>
              <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>📦</div>
              <h3 style={{ color: 'white', fontSize: '1.8rem', marginBottom: '1rem' }}>Custom Specifications & Bulk Orders</h3>
              <p style={{ color: 'rgba(255,255,255,0.75)', maxWidth: '700px', margin: '0 auto 2.5rem', lineHeight: '1.8', fontSize: '1.05rem', fontFamily: 'var(--font-outfit), sans-serif' }}>
                We can source custom GSM, dimensions, blend ratios, colours, and packaging to meet your specific bulk requirements. Contact our sales team for detailed quotations and supply availability.
              </p>
              <Link href="/impex/contact" className="btn btn-primary" style={{ padding: '1rem 3rem' }}>Request Bulk Quotation</Link>
            </div>
          </main>
        </div>
      </section>
    </div>
  );
}
