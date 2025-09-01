import { NextApiRequest, NextApiResponse } from 'next';
import { db } from '../../../lib/firebaseAdmin';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const salesRef = db.collection('sales');
    const snapshot = await salesRef.get();
    const sales = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(sales);
  } else if (req.method === 'POST') {
    const { productId, quantity, totalPrice } = req.body;
    const newSale = {
      productId,
      quantity,
      totalPrice,
      date: new Date().toISOString(),
    };
    const docRef = await db.collection('sales').add(newSale);
    res.status(201).json({ id: docRef.id, ...newSale });
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
