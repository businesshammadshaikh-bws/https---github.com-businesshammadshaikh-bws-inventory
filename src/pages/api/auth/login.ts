import { NextApiRequest, NextApiResponse } from 'next';
import admin from '../../../lib/firebaseAdmin';

export default async function login(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  const { email } = req.body;

  try {
    const user = await admin.auth().getUserByEmail(email);
    // This is a simplified example. In a real-world application, you would
    // need to verify the password. This is not possible with the Admin SDK.
    // You would typically handle this on the client-side using the Firebase
    // Authentication SDK, and then send the ID token to the server to be
    // verified.
    const customToken = await admin.auth().createCustomToken(user.uid);
    res.status(200).json({ token: customToken });
  } catch (error) {
    res.status(401).json({ message: 'Invalid credentials', error });
  }
}
