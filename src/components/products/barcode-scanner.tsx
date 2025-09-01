'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
// @ts-expect-error -- The `barcode-scan` library does not have TypeScript definitions.
import BarcodeScanner from 'barcode-scan';

export default function BarcodeScannerComponent() {
  const [scanned, setScanned] = useState(false);
  const [code, setCode] = useState<string | null>(null);

  const onBarcodeScan = (scannedCode: string) => {
    setCode(scannedCode);
    setScanned(true);
  };

  const startScanning = () => {
    const scanner = new BarcodeScanner({ onScan: onBarcodeScan });
    scanner.start();
  };

  return (
    <div>
      <Button onClick={startScanning}>Scan Barcode</Button>
      {scanned && code && <p>Scanned Barcode: {code}</p>}
    </div>
  );
}
