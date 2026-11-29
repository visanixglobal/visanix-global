import ProductsClient from '../lib/products-client'

export const metadata = {
  title: 'PTFE Products Catalogue | Sheets, Rods, Tubes & Gaskets',
  description: 'Compare PTFE skived and moulded sheets, rods, tubes, gaskets and custom machined components. Check available dimensions and grades or request a quote for delivery across India.',
  alternates: { canonical: 'https://www.visanixglobal.com/polymers/products' },
}

export default function PolymersProducts() { return <ProductsClient /> }
