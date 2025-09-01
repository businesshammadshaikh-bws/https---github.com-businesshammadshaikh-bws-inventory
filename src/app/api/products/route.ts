
import { NextResponse } from 'next/server';
import admin from '@/lib/firebase';
import { z } from 'zod';

const schema = z.object({
  productName: z.string().min(1, { message: 'Product name is required' }),
  sku: z.string().min(1, { message: 'SKU is required' }),
  category: z.string().min(1, { message: 'Category is required' }),
  stockQuantity: z.coerce.number().int().min(0, { message: 'Stock quantity must be a positive number' }),
});

export async function GET() {
  try {
    const firestore = admin.firestore();
    const productsSnapshot = await firestore.collection('products').get();
    const products = productsSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return NextResponse.json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    return NextResponse.json({ error: 'Failed to fetch products' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const validatedFields = schema.safeParse(body);

    if (!validatedFields.success) {
      return NextResponse.json({ errors: validatedFields.error.flatten().fieldErrors }, { status: 400 });
    }

    const firestore = admin.firestore();
    const newProduct = {
      ...validatedFields.data,
      createdAt: new Date().toISOString(),
    };
    const docRef = await firestore.collection('products').add(newProduct);
    return NextResponse.json({ id: docRef.id, ...newProduct });
  } catch (error) {
    console.error('Error creating product:', error);
    return NextResponse.json({ error: 'Failed to create product' }, { status: 500 });
  }
}
