
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';

interface ErrorState {
  productName?: string[];
  sku?: string[];
  category?: string[];
  stockQuantity?: string[];
}

export default function NewProductPage() {
  const [productName, setProductName] = useState('');
  const [sku, setSku] = useState('');
  const [category, setCategory] = useState('');
  const [stockQuantity, setStockQuantity] = useState('');
  const [errors, setErrors] = useState<ErrorState>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});

    const res = await fetch('/api/products', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        productName,
        sku, 
        category, 
        stockQuantity: parseInt(stockQuantity)
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setErrors(data.errors);
    } else {
      router.push('/products');
    }

    setIsSubmitting(false);
  };

  return (
    <div className="p-6 bg-primary min-h-screen text-light-text">
      <div className="flex items-center justify-between mb-8">
        <Link href="/products" className="flex items-center text-light-text hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Products
        </Link>
      </div>
      <div className="bg-secondary p-8 rounded-lg shadow-lg max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold mb-6 text-white">Add New Product</h1>
        <form onSubmit={handleSubmit}>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="product-name" className="block text-sm font-medium mb-2">Product Name</label>
              <input type="text" id="product-name" name="product-name" value={productName} onChange={(e) => setProductName(e.target.value)} className="w-full bg-accent/50 border-accent/70 border rounded-lg px-4 py-2 text-light-text focus:outline-none focus:ring-2 focus:ring-accent" />
              {errors?.productName && <p className="text-red-500 text-xs mt-1">{errors.productName[0]}</p>}
            </div>
            <div>
              <label htmlFor="sku" className="block text-sm font-medium mb-2">SKU</label>
              <input type="text" id="sku" name="sku" value={sku} onChange={(e) => setSku(e.target.value)} className="w-full bg-accent/50 border-accent/70 border rounded-lg px-4 py-2 text-light-text focus:outline-none focus:ring-2 focus:ring-accent" />
              {errors?.sku && <p className="text-red-500 text-xs mt-1">{errors.sku[0]}</p>}
            </div>
            <div>
              <label htmlFor="category" className="block text-sm font-medium mb-2">Category</label>
              <input type="text" id="category" name="category" value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-accent/50 border-accent/70 border rounded-lg px-4 py-2 text-light-text focus:outline-none focus:ring-2 focus:ring-accent" />
              {errors?.category && <p className="text-red-500 text-xs mt-1">{errors.category[0]}</p>}
            </div>
            <div>
              <label htmlFor="stock-quantity" className="block text-sm font-medium mb-2">Stock Quantity</label>
              <input type="number" id="stock-quantity" name="stock-quantity" value={stockQuantity} onChange={(e) => setStockQuantity(e.target.value)} className="w-full bg-accent/50 border-accent/70 border rounded-lg px-4 py-2 text-light-text focus:outline-none focus:ring-2 focus:ring-accent" />
              {errors?.stockQuantity && <p className="text-red-500 text-xs mt-1">{errors.stockQuantity[0]}</p>}
            </div>
          </div>
          <div className="mt-8 flex justify-end">
            <button type="submit" disabled={isSubmitting} className="bg-accent hover:bg-accent/80 text-white font-bold py-2 px-6 rounded-lg shadow-md transition-all duration-300 ease-in-out disabled:opacity-50">
              {isSubmitting ? 'Adding...' : 'Add Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
