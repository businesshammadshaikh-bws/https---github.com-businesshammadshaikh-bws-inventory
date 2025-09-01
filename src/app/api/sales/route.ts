
import { NextResponse } from 'next/server';
import admin from '@/lib/firebase';

export async function GET() {
  try {
    const firestore = admin.firestore();
    const salesSnapshot = await firestore.collection('sales').get();
    const sales = salesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return NextResponse.json(sales);
  } catch (error) {
    console.error('Error fetching sales:', error);
    return NextResponse.json({ error: 'Failed to fetch sales' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const firestore = admin.firestore();
    const newSale = {
      ...body,
      date: new Date().toISOString(),
    };
    const docRef = await firestore.collection('sales').add(newSale);
    return NextResponse.json({ id: docRef.id, ...newSale });
  } catch (error) {
    console.error('Error creating sale:', error);
    return NextResponse.json({ error: 'Failed to create sale' }, { status: 500 });
  }
}
