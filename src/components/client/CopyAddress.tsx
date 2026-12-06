'use client';

import { useEffect, useState } from 'react';
import { address } from '../../lib/links';

export default function CopyAddress() {
  const [status, setStatus] = useState('');
  const [enabled, setEnabled] = useState(false);
  useEffect(() => setEnabled(true), []);

  async function copy() {
    try {
      await navigator.clipboard.writeText(address);
      setStatus('Address copied.');
    } catch {
      setStatus('Select the address above to copy it.');
    }
  }

  return (
    <>
      <button type="button" className="button outline copy-address" onClick={copy} hidden={!enabled}>Copy address</button>
      <span className="copy-status" role="status">{status}</span>
    </>
  );
}
