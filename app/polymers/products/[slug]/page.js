import { notFound } from 'next/navigation'
import { productData } from '@/app/products/[slug]/productData'
import ProductDetails from '@/app/products/[slug]/ProductDetails'

export async function generateStaticParams() {
  return Object.keys(productData).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
  const product = productData[params.slug]
  if (!product) return {}
  return {
    title: product.metaTitle,
    description: product.metaDescription,
    alternates: { canonical: `https://www.visanixglobal.com/polymers/products/${params.slug}` },
    openGraph: {
      title: product.metaTitle,
      description: product.metaDescription,
      url: `https://www.visanixglobal.com/polymers/products/${params.slug}`,
      images: [{ url: product.image, alt: product.imageAlt }],
    },
  }
}

export default function PolymersProductSlug({ params }) {
  const product = productData[params.slug]
  if (!product) notFound()

  const breadcrumbJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://www.visanixglobal.com/polymers' },
      { '@type': 'ListItem', position: 2, name: 'Products', item: 'https://www.visanixglobal.com/polymers/products' },
      { '@type': 'ListItem', position: 3, name: product.title, item: `https://www.visanixglobal.com/polymers/products/${params.slug}` },
    ],
  }

  const productJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.title,
    description: product.metaDescription,
    image: product.image ? `https://www.visanixglobal.com${product.image}` : 'https://www.visanixglobal.com/og-image.png',
    url: breadcrumbJsonLd.itemListElement[2].item,
    sku: product.sku,
    additionalProperty: product.specs.map(({ label, value }) => ({
      '@type': 'PropertyValue',
      name: label,
      value,
    })),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />
      <ProductDetails product={product} brand="Visanix Polymers" basePath="/polymers" />
    </>
  )
}
