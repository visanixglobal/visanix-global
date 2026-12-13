import TowelConverterClient from './towel-converter-client'

export const metadata = {
  title: 'Towel Weight ⇄ Pieces Converter | Visanix Impex',
  description: 'Internal towel & microfibre weight to pieces converter for finished pieces and fabric rolls. GSM calculator | Visanix Impex.',
  alternates: { canonical: 'https://www.visanixglobal.com/impex/calculator' },
  robots: {
    index: false,
    follow: false,
  },
}

export default function TowelConverterPage() {
  return <TowelConverterClient />
}
