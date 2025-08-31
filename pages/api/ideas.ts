import type { NextApiRequest, NextApiResponse } from 'next';
import clientPromise from '../../lib/mongodb';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === 'POST') {
    try {
      const { idea, name, email } = req.body;

      // Basic validation
      if (!idea || !name || !email) {
        return res.status(400).json({ message: 'Missing required fields' });
      }

      const client = await clientPromise;
      const db = client.db(process.env.MONGODB_DB);

      const newIdea = {
        idea,
        name,
        email,
        createdAt: new Date(),
      };

      const result = await db.collection('ideas').insertOne(newIdea);

      res.status(201).json({ message: 'Idea submitted successfully!', insertedId: result.insertedId });
    } catch (e) {
      console.error(e);
      res.status(500).json({ message: 'Something went wrong' });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
