import type { NextApiRequest, NextApiResponse } from 'next';
import { getIronSession, IronSession } from 'iron-session';
import { sessionOptions } from '../../lib/session';
import clientPromise from '../../lib/mongodb';
import { User } from '../../types';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const session: IronSession<{ user?: User & { isAuthenticated: boolean } }> = await getIronSession(
    req,
    res,
    sessionOptions
  );

  if (!session.user?.isAuthenticated) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const userEmail = session.user.email;

  if (req.method === 'GET') {
    try {
      const client = await clientPromise;
      const db = client.db("my-digital-atelier");
      const userIdeas = await db.collection('ideas').find({ owner: userEmail }).toArray();
      res.status(200).json(userIdeas);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Something went wrong' });
    }
  } else if (req.method === 'POST') {
    try {
      const { idea, projectType } = req.body;

      if (!idea || !projectType) {
        return res.status(400).json({ message: 'Missing required fields' });
      }

      const client = await clientPromise;
      const db = client.db("my-digital-atelier");

      const newIdea = {
        owner: userEmail,
        idea,
        projectType,
        createdAt: new Date(),
      };

      const result = await db.collection('ideas').insertOne(newIdea);

      res.status(201).json({ message: 'Idea submitted successfully!', idea: { ...newIdea, _id: result.insertedId } });
    } catch (e) {
      console.error(e);
      res.status(500).json({ message: 'Something went wrong' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
