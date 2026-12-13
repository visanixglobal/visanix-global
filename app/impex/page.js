import ImpexHome from './lib/page-client'

export const metadata = {
  title: 'Visanix Impex | Cotton Terry Towels & Microfiber Textile Supplier India — Bulk Supply',
  description: 'Visanix Impex — B2B bulk supplier and distributor of cotton terry towels and microfiber cleaning textiles across India. Supplying wholesale, hospitality, automotive, and institutional customers. A division of Visanix Global, New Delhi.',
  keywords: 'cotton terry towel supplier India, bulk towel supplier India, microfiber towel supplier India, microfiber cleaning cloth supplier, hotel towel supplier India, automotive cleaning towel supplier, wholesale towel distributor India, cotton bath towels wholesale, microfiber car cleaning towels, bulk textile supply India, hospitality towel supplier, institutional towel supply, cotton hand towels wholesale India, microfiber coral fleece towels India',
  alternates: { canonical: 'https://www.visanixglobal.com/impex' },
}

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'What towel products does Visanix Impex supply?',
      acceptedAnswer: { '@type': 'Answer', text: 'Visanix Impex supplies cotton terry towels (bath, hand, face, hotel towels), microfiber automotive cleaning towels (coral fleece, twisted-loop, dual-pile), microfiber household cleaning textiles, microfiber bath and sports towels, and specialised cleaning fabrics. All available for wholesale bulk orders across India.' },
    },
    {
      '@type': 'Question',
      name: 'What is the difference between cotton terry towels and microfiber towels?',
      acceptedAnswer: { '@type': 'Answer', text: 'Cotton terry towels are traditional absorbent towels ideal for hospitality, household, and retail use. Microfiber towels are synthetic high-performance textiles with superior water absorption, quick-drying properties, and lint-free characteristics, ideal for automotive detailing, sports, and professional cleaning applications.' },
    },
    {
      '@type': 'Question',
      name: 'Does Visanix Impex manufacture these products?',
      acceptedAnswer: { '@type': 'Answer', text: 'Visanix Impex is a B2B bulk supplier and sourcing partner. We source cotton terry towels through our established Indian supplier network and microfiber textiles through domestic and international manufacturing partners. We focus on bulk distribution and supply chain management.' },
    },
    {
      '@type': 'Question',
      name: 'What industries does Visanix Impex serve?',
      acceptedAnswer: { '@type': 'Answer', text: 'We serve wholesalers, distributors, retailers, hospitality businesses (hotels, resorts), automotive businesses (car detailing, washing centers), sports and fitness facilities, institutional buyers, and commercial cleaning companies across India.' },
    },
    {
      '@type': 'Question',
      name: 'What is the minimum order quantity for bulk supply?',
      acceptedAnswer: { '@type': 'Answer', text: 'Minimum order quantities vary by product category and specification. Contact us at sahil@visanixglobal.com or WhatsApp +91 9667445766 for specific MOQ details and bulk pricing.' },
    },
    {
      '@type': 'Question',
      name: 'How do I request a bulk quotation from Visanix Impex?',
      acceptedAnswer: { '@type': 'Answer', text: 'Contact us via email at sahil@visanixglobal.com, WhatsApp +91 9667445766, or use our bulk enquiry form at https://www.visanixglobal.com/impex/contact. Provide product details, required quantity, specifications, and delivery location for a detailed quotation.' },
    },
  ],
}

export default function ImpexHomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <ImpexHome />
    </>
  )
}
