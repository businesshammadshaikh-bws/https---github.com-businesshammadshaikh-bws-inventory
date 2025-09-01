
import SalesActivityChart from '@/components/dashboard/SalesActivityChart';
import InventorySummary from '@/components/dashboard/InventorySummary';
import ProductDetails from '@/components/dashboard/ProductDetails';
import PurchaseOrders from '@/components/dashboard/PurchaseOrders';
import SalesOrders from '@/components/dashboard/SalesOrders';

async function getSales() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/sales`, { cache: 'no-store' });
  if (!res.ok) return [];
  return res.json();
}

async function getPurchases() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/purchases`, { cache: 'no-store' });
  if (!res.ok) return [];
  return res.json();
}

async function getProducts() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/products`, { cache: 'no-store' });
  if (!res.ok) return [];
  return res.json();
}

export default async function DashboardPage() {
  const sales = await getSales();
  const purchases = await getPurchases();
  const products = await getProducts();

  return (
    <div className="p-8 bg-primary min-h-screen">
      <h1 className="text-3xl font-bold mb-8 text-white">Dashboard</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <SalesActivityChart sales={sales} />
        </div>
        <div className="lg:col-span-1">
          <InventorySummary products={products} />
        </div>
        <div className="lg:col-span-3">
          <ProductDetails products={products.slice(0, 5)} />
        </div>
        <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-2 gap-8">
            <PurchaseOrders purchases={purchases.slice(0, 5)} />
            <SalesOrders sales={sales.slice(0, 5)} />
        </div>
      </div>
    </div>
  );
}
