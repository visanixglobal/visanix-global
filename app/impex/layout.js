import './impex.css'
import ImpexLayoutWrapper from '@/components/impex/ImpexLayoutWrapper'

export const metadata = {
  metadataBase: new URL('https://www.visanixglobal.com'),
  title: {
    default: 'Visanix Impex | Cotton Terry Towels & Microfiber Textile Supplier India',
    template: '%s | Visanix Impex',
  },
  description: 'Visanix Impex — B2B bulk supplier and distributor of cotton terry towels and microfiber cleaning textiles across India. Serving wholesalers, distributors, hospitality, automotive, and institutional customers. A division of Visanix Global, New Delhi.',
  keywords: 'cotton terry towel supplier India, bulk towel supplier India, microfiber towel supplier India, microfiber cleaning cloth supplier, hotel towel supplier India, automotive cleaning towel supplier, wholesale towel distributor India, cotton bath towels wholesale, microfiber car cleaning towels, bulk textile supply India, hospitality towel supplier, institutional towel supply, cotton hand towels wholesale India, microfiber coral fleece towels India, B2B towel supplier Delhi',
  openGraph: {
    title: 'Visanix Impex | Cotton Terry Towels & Microfiber Textile Supplier India',
    description: 'B2B bulk supplier of cotton terry towels and microfiber cleaning textiles — serving wholesale, hospitality, automotive, and institutional customers across India.',
    url: 'https://www.visanixglobal.com/impex',
    siteName: 'Visanix Impex',
    locale: 'en_IN',
    type: 'website',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Visanix Impex — B2B Towel & Textile Supplier India' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Visanix Impex | B2B Towel & Textile Supplier India',
    description: 'Cotton terry towels, microfiber cleaning textiles, automotive towels — B2B bulk supply across India. A division of Visanix Global.',
    images: ['/og-image.png'],
  },
  alternates: { canonical: 'https://www.visanixglobal.com/impex' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true } },
}

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': ['Organization', 'LocalBusiness'],
      '@id': 'https://www.visanixglobal.com/impex#organization',
      name: 'Visanix Impex',
      alternateName: ['Visanix Global Impex Division', 'Visanix Towel Supplier'],
      url: 'https://www.visanixglobal.com/impex',
      logo: 'https://www.visanixglobal.com/visanix-impex-logo.png',
      image: 'https://www.visanixglobal.com/og-image.png',
      description: 'Visanix Impex is the towel and textile division of Visanix Global. We specialise in the bulk sourcing and supply of cotton terry towels, microfiber towels and specialised cleaning textiles for wholesalers, distributors, retailers, hospitality businesses, automotive businesses and institutional buyers across India.',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'B-1/192, Paschim Vihar',
        addressLocality: 'New Delhi',
        addressRegion: 'Delhi',
        postalCode: '110063',
        addressCountry: 'IN',
      },
      geo: { '@type': 'GeoCoordinates', latitude: '28.6679', longitude: '77.0993' },
      telephone: '+91-9667445766',
      email: 'sahil@visanixglobal.com',
      priceRange: '₹₹',
      openingHoursSpecification: {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '18:00',
      },
      areaServed: [
        { '@type': 'City', name: 'Delhi' },
        { '@type': 'City', name: 'Gurugram' },
        { '@type': 'City', name: 'Noida' },
        { '@type': 'City', name: 'Mumbai' },
        { '@type': 'City', name: 'Bangalore' },
        { '@type': 'City', name: 'Chennai' },
        { '@type': 'City', name: 'Hyderabad' },
        { '@type': 'City', name: 'Pune' },
        { '@type': 'Country', name: 'India' },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Towel & Cleaning Textile Products',
        url: 'https://www.visanixglobal.com/impex/products',
      },
      parentOrganization: {
        '@type': 'Organization',
        name: 'Visanix Global',
        url: 'https://www.visanixglobal.com',
      },
      sameAs: [
        'https://www.indiamart.com/visanix-global/',
        'https://www.linkedin.com/company/visanix-global',
      ],
      knowsAbout: [
        'Cotton Terry Towels', 'Microfiber Towels', 'Microfiber Coral Fleece Towels', 
        'Automotive Cleaning Towels', 'Hotel Towel Supply', 'Hospitality Towels',
        'Microfiber Cleaning Textiles', 'Wholesale Towel Distribution', 'Bulk Towel Supply',
        'Institutional Towel Supply', 'B2B Textile Supply', 'Microfiber Automotive Towels',
        'Cotton Bath Towels', 'Microfiber Household Cleaning', 'Commercial Towel Supply',
      ],
    },
    {
      '@type': 'WebSite',
      '@id': 'https://www.visanixglobal.com/impex#website',
      url: 'https://www.visanixglobal.com/impex',
      name: 'Visanix Impex',
      description: 'B2B bulk supplier and distributor of cotton terry towels and microfiber cleaning textiles in India',
      publisher: { '@id': 'https://www.visanixglobal.com/impex#organization' },
      inLanguage: 'en-IN',
    },
  ],
}

export default function ImpexLayout({ children }) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ImpexLayoutWrapper>{children}</ImpexLayoutWrapper>
    </>
  )
}
