import { notFound } from 'next/navigation'
import { productData } from './productData'
import ProductDetails from './ProductDetails'

export async function generateStaticParams() {
    return Object.keys(productData).map((slug) => ({ slug }))
}

export async function generateMetadata({ params }) {
    const product = productData[params.slug]
    if (!product) return {}

    return {
        title: product.metaTitle,
        description: product.metaDescription,
        alternates: {
            canonical: `/polymers/products/${params.slug}`,
        },
        openGraph: {
            title: product.metaTitle,
            description: product.metaDescription,
            url: `https://www.visanixglobal.com/polymers/products/${params.slug}`,
            images: [
                {
                    url: product.image,
                    alt: product.imageAlt,
                },
            ],
        },
    }
}

export default function ProductPage({ params }) {
    const product = productData[params.slug]
    if (!product) notFound()

    const faqSchema = product.faqs ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": product.faqs.map((faq) => ({
            "@type": "Question",
            "name": faq.q,
            "acceptedAnswer": { "@type": "Answer", "text": faq.a }
        }))
    } : null

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": "https://www.visanixglobal.com" },
            { "@type": "ListItem", "position": 2, "name": "Products", "item": "https://www.visanixglobal.com/products" },
            { "@type": "ListItem", "position": 3, "name": product.title, "item": `https://www.visanixglobal.com/products/${params.slug}` }
        ]
    }

    return (
        <>
            {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}
            <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
            <ProductDetails product={product} />
        </>
    )
}
