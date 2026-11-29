'use client';

import { useState } from 'react';
import Link from 'next/link';
import { GRADES, massFromLength } from '@/app/calculator/ptfe-weight';
import styles from './sheets.module.css';

const fields = [
  ['length', 'Length (mm)', '1000'],
  ['width', 'Width (mm)', '1000'],
  ['thickness', 'Thickness (mm)', '3'],
  ['quantity', 'Quantity', '1'],
];

export default function SheetWeightEstimator() {
  const [values, setValues] = useState(Object.fromEntries(fields.map(([key, , value]) => [key, value])));
  const [grade, setGrade] = useState(GRADES[0].name);
  const density = GRADES.find(item => item.name === grade).d;
  const { length, width, thickness, quantity } = values;
  const weight = massFromLength(Number(width) * Number(thickness), Number(length), density) * Number(quantity);
  const valid = Object.values(values).every(value => Number.isFinite(Number(value)) && Number(value) > 0)
    && Number.isSafeInteger(Number(quantity)) && Number.isFinite(weight) && weight > 0;
  const estimate = valid ? new Intl.NumberFormat('en-IN', { maximumSignificantDigits: 4 }).format(weight) : '';
  const query = new URLSearchParams({ grade, length, width, thickness, quantity });

  return (
    <section id="weight-estimator" style={{ marginTop: '3rem' }}>
      <h2>PTFE sheet weight estimator</h2>
      <p>Enter the dimensions of one sheet and the order quantity. Weight is an estimate using nominal grade density.</p>
      <div className={styles.fields}>
        <label>
          Grade
          <select value={grade} onChange={event => setGrade(event.target.value)}>
            {GRADES.slice(0, 6).map(item => <option key={item.name}>{item.name}</option>)}
          </select>
        </label>
        {fields.map(([key, label]) => (
          <label key={key}>
            {label}
            <input type="number" min={key === 'quantity' ? 1 : 0} step={key === 'quantity' ? 1 : 'any'}
              value={values[key]} onChange={event => setValues({ ...values, [key]: event.target.value })} />
          </label>
        ))}
      </div>
      <p aria-live="polite">{valid ? `Estimated order weight: ${estimate} kg` : 'Enter positive dimensions and a whole-number quantity.'}</p>
      {valid && <Link className="btn btn-primary" href={`/polymers/contact?${query}#enquiry`}>Request a quote with these dimensions</Link>}
    </section>
  );
}
