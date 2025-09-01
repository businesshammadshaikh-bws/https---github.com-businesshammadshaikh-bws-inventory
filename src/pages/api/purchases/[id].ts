import { NextApiRequest, NextApiResponse } from 'next';
import { db } from '../../../lib/firebaseAdmin';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (req.method === 'GET') {
    const doc = await db.collection('purchases').doc(id as string).get();
    if (!doc.exists) {
      return res.status(404).json({ message: 'Purchase not found' });
    }
    res.status(200).json({ id: doc.id, ...doc.data() });
  } else if (req.method === 'PUT') {
    const { productId, quantity, totalPrice } = req.body;
    const updatedPurchase = {
      productId,
      quantity,
      totalPrice,
    };
    await db.collection('purchases').doc(id as string).update(updatedPurchase);
    res.status(200).json({ id, ...updatedPurchase });
  } else if (req.method === 'DELETE') {
    await db.collection('purchases').doc(id as string).delete();
    res.status(204).end();
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
