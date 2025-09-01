'use client';

import { useState, useEffect } from 'react';
import WarehouseTable from '@/components/warehouse/warehouse-table';
import NewWarehouse from '@/components/warehouse/new-warehouse';

export default function WarehousePage() {
  const [warehouses, setWarehouses] = useState([]);

  const fetchWarehouses = async () => {
    const res = await fetch('/api/warehouses');
    const data = await res.json();
    setWarehouses(data);
  };

  useEffect(() => {
    fetchWarehouses();
  }, []);

  return (
    <div>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-white">Warehouse</h2>
        <NewWarehouse onWarehouseCreated={fetchWarehouses} />
      </div>
      <WarehouseTable warehouses={warehouses} />
    </div>
  );
}
