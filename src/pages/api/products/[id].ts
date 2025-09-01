import { NextApiRequest, NextApiResponse } from 'next';
import { db } from '../../../lib/firebaseAdmin';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (req.method === 'GET') {
    const doc = await db.collection('products').doc(id as string).get();
    if (!doc.exists) {
      return res.status(404).json({ message: 'Product not found' });
    }
    res.status(200).json({ id: doc.id, ...doc.data() });
  } else if (req.method === 'PUT') {
    const { name, price, quantity } = req.body;
    const updatedProduct = {
      name,
      price,
      quantity,
    };
    await db.collection('products').doc(id as string).update(updatedProduct);
    res.status(200).json({ id, ...updatedProduct });
  } else if (req.method === 'DELETE') {
    await db.collection('products').doc(id as string).delete();
    res.status(204).end();
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
