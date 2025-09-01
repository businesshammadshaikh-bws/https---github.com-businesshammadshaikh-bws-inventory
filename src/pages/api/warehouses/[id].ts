import { NextApiRequest, NextApiResponse } from 'next';
import { db } from '../../../lib/firebaseAdmin';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;

  if (req.method === 'GET') {
    const doc = await db.collection('warehouses').doc(id as string).get();
    if (!doc.exists) {
      return res.status(404).json({ message: 'Warehouse not found' });
    }
    res.status(200).json({ id: doc.id, ...doc.data() });
  } else if (req.method === 'PUT') {
    const { name, location } = req.body;
    const updatedWarehouse = {
      name,
      location,
    };
    await db.collection('warehouses').doc(id as string).update(updatedWarehouse);
    res.status(200).json({ id, ...updatedWarehouse });
  } else if (req.method === 'DELETE') {
    await db.collection('warehouses').doc(id as string).delete();
    res.status(204).end();
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
