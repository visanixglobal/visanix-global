import Link from 'next/link';
import { productData } from '@/app/products/[slug]/productData';
import SheetWeightEstimator from './SheetWeightEstimator';
import styles from './sheets.module.css';

const title = 'Skived vs Moulded PTFE Sheet';
const description = 'Compare skived and moulded PTFE sheet thicknesses, sizes, grades and uses. Estimate order weight and request a quote from Visanix Polymers.';
const canonical = 'https://www.visanixglobal.com/polymers/products/ptfe-sheet-comparison';

export const metadata = {
  title,
  description,
  alternates: { canonical },
  openGraph: { title, description, url: canonical },
};

const sheetSlugs = ['ptfe-sheet-skived', 'ptfe-sheet-moulded'];
const [skived, moulded] = sheetSlugs.map(slug => productData[slug]);
const spec = (product, label) => product.specs.find(item => item.label === label).value;

const rows = [
  ['Published thickness range', spec(skived, 'Thickness Range'), spec(moulded, 'Thickness Range')],
  ['Published formats', spec(skived, 'Available Widths') + ' widths', spec(moulded, 'Standard Sizes') + ' slabs'],
  ['Grades', spec(skived, 'Grade'), spec(moulded, 'Grades Available')],
  ['Typical uses', skived.sheetApplication, moulded.sheetApplication],
  ['Thickness tolerance', spec(skived, 'Thickness tolerance'), spec(moulded, 'Thickness tolerance')],
];

export default function PTFESheetComparison() {
  return (
    <section className={styles.section}>
      <div className="container">
        <nav aria-label="Breadcrumb" className={styles.links}>
          <Link href="/polymers/products">Products</Link>
          <Link href="/polymers/products/ptfe-grades">PTFE material guide</Link>
        </nav>
        <h1>{title}</h1>
        <p>Start with skived sheet for thinner gaskets and liners. Consider moulded sheet for thicker plates and machining blanks. The two ranges overlap, so confirm the required grade, usable sheet size and tolerance before ordering.</p>
        <div className={styles.tableWrap}>
          <table className={styles.table}>
            <caption>Visanix PTFE sheet specifications by product form</caption>
            <thead>
              <tr>
                <th scope="col">Specification</th>
                {sheetSlugs.map(slug => (
                  <th key={slug} scope="col"><Link href={`/polymers/products/${slug}`}>{productData[slug].title}</Link></th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, left, right]) => (
                <tr key={label}><th scope="row">{label}</th><td>{left}</td><td>{right}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
        <h2>Examples by thickness</h2>
        <ul style={{ paddingLeft: '1.5rem' }}>
          <li>For a 2 mm gasket blank, start with skived sheet and include the cut dimensions and thickness tolerance.</li>
          <li>For a 5–6 mm requirement, both published ranges apply. Compare the available grade, usable dimensions and tolerance for the actual part.</li>
          <li>For a 20 mm machining blank, start with moulded sheet and allow for material removed during machining.</li>
        </ul>
        <SheetWeightEstimator />
      </div>
    </section>
  );
}
