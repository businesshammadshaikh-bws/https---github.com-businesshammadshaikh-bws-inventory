import { NextApiRequest, NextApiResponse } from 'next';
import { db } from '../../../lib/firebaseAdmin';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const purchasesRef = db.collection('purchases');
    const snapshot = await purchasesRef.get();
    const purchases = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(purchases);
  } else if (req.method === 'POST') {
    const { productId, quantity, totalPrice } = req.body;
    const newPurchase = {
      productId,
      quantity,
      totalPrice,
      date: new Date().toISOString(),
    };
    const docRef = await db.collection('purchases').add(newPurchase);
    res.status(201).json({ id: docRef.id, ...newPurchase });
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
