
import { NextResponse } from 'next/server';
import admin from '@/lib/firebase';

export async function GET() {
  try {
    const firestore = admin.firestore();
    const purchasesSnapshot = await firestore.collection('purchases').get();
    const purchases = purchasesSnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    return NextResponse.json(purchases);
  } catch (error) {
    console.error('Error fetching purchases:', error);
    return NextResponse.json({ error: 'Failed to fetch purchases' }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const firestore = admin.firestore();
    const newPurchase = {
      ...body,
      date: new Date().toISOString(),
    };
    const docRef = await firestore.collection('purchases').add(newPurchase);
    return NextResponse.json({ id: docRef.id, ...newPurchase });
  } catch (error) {
    console.error('Error creating purchase:', error);
    return NextResponse.json({ error: 'Failed to create purchase' }, { status: 500 });
  }
}
