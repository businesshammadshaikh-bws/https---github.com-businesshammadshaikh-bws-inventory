import { NextApiRequest, NextApiResponse } from 'next';
import { db } from '../../../lib/firebaseAdmin';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const warehousesRef = db.collection('warehouses');
    const snapshot = await warehousesRef.get();
    const warehouses = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
    res.status(200).json(warehouses);
  } else if (req.method === 'POST') {
    const { name, location } = req.body;
    const newWarehouse = {
      name,
      location,
    };
    const docRef = await db.collection('warehouses').add(newWarehouse);
    res.status(201).json({ id: docRef.id, ...newWarehouse });
  } else {
    res.status(405).json({ message: 'Method not allowed' });
  }
}
