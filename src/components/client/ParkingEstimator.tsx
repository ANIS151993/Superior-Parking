'use client';

import { useState } from 'react';
import { monthlyRate, regularRate } from '../../data/business';
import { dollars, estimateParking } from '../../lib/pricing';

export default function ParkingEstimator() {
  const [mode, setMode] = useState<'hourly' | 'monthly'>('hourly');
  const [quantity, setQuantity] = useState('1');
  const result = estimateParking(mode, quantity);
  const unit = mode === 'hourly' ? 'hours' : 'months';
  const maximum = mode === 'hourly' ? 24 : 12;

  return (
    <div className="estimator">
      <div className="estimator-inputs">
        <label htmlFor="estimate-mode">Rate
          <select id="estimate-mode" value={mode} onChange={(event) => {
            setMode(event.target.value === 'monthly' ? 'monthly' : 'hourly');
            setQuantity('1');
          }}>
            <option value="hourly">Regular hourly ({dollars(regularRate.cents)})</option>
            <option value="monthly">Monthly ({dollars(monthlyRate.cents)})</option>
          </select>
        </label>
        <label htmlFor="estimate-duration">Number of {unit}
          <input id="estimate-duration" inputMode="numeric" value={quantity}
            aria-invalid={result === null} aria-describedby="estimate-range"
            onChange={(event) => setQuantity(event.target.value)} />
        </label>
      </div>
      <p id="estimate-range">Enter a whole number from 0 to {maximum} {unit}.</p>
      <output aria-live="polite" htmlFor="estimate-mode estimate-duration">
        {result === null ? 'Enter a valid duration to see an estimate.' : `Example estimate: ${dollars(result)}`}
      </output>
    </div>
  );
}
