
'use client';

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import NewPurchase from '@/components/purchases/new-purchase';

export default function PurchasesPage() {
  const [purchases, setPurchases] = useState([]);
  const [isNewPurchaseOpen, setIsNewPurchaseOpen] = useState(false);

  const fetchPurchases = async () => {
    const res = await fetch('/api/purchases');
    const data = await res.json();
    setPurchases(data);
  };

  useEffect(() => {
    fetchPurchases();
  }, []);

  const handlePurchaseCreated = () => {
    fetchPurchases();
  };

  return (
    <div className="p-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Purchases</h1>
        <NewPurchase isOpen={isNewPurchaseOpen} onOpenChange={setIsNewPurchaseOpen} onPurchaseCreated={handlePurchaseCreated} />
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All Purchases</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Supplier</TableHead>
                <TableHead>Product</TableHead>
                <TableHead>Quantity</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Total</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {purchases.map((purchase) => (
                <TableRow key={purchase.id}>
                  <TableCell>{purchase.supplierName}</TableCell>
                  <TableCell>{purchase.product}</TableCell>
                  <TableCell>{purchase.quantity}</TableCell>
                  <TableCell>${purchase.price.toFixed(2)}</TableCell>
                  <TableCell>${purchase.total.toFixed(2)}</TableCell>
                  <TableCell>{new Date(purchase.date).toLocaleDateString()}</TableCell>
                  <TableCell>
                    <Badge>{purchase.status}</Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
