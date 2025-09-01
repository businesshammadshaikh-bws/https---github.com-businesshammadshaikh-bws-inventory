
'use client';

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function InventorySummary({ products }) {
  const totalItems = products.reduce((acc, product) => acc + product.stockQuantity, 0);
  const totalValue = products.reduce((acc, product) => acc + (product.price * product.stockQuantity), 0);
  const lowStockItems = products.filter(p => p.stockQuantity > 0 && p.stockQuantity < 10).length;
  const outOfStockItems = products.filter(p => p.stockQuantity === 0).length;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Inventory Summary</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-2 gap-4">
        <div className="flex flex-col items-center justify-center p-4 border rounded-lg">
          <p className="text-2xl font-bold">${totalValue.toLocaleString()}</p>
          <p className="text-sm text-muted-foreground">Total Value</p>
        </div>
        <div className="flex flex-col items-center justify-center p-4 border rounded-lg">
          <p className="text-2xl font-bold">{totalItems}</p>
          <p className="text-sm text-muted-foreground">Total Items</p>
        </div>
        <div className="flex flex-col items-center justify-center p-4 border rounded-lg">
          <p className="text-2xl font-bold text-yellow-500">{lowStockItems}</p>
          <p className="text-sm text-muted-foreground">Low Stock</p>
        </div>
        <div className="flex flex-col items-center justify-center p-4 border rounded-lg">
          <p className="text-2xl font-bold text-red-500">{outOfStockItems}</p>
          <p className="text-sm text-muted-foreground">Out of Stock</p>
        </div>
      </CardContent>
    </Card>
  );
}
