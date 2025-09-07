import type { NextApiRequest, NextApiResponse } from 'next';
import { getIronSession, IronSession } from 'iron-session';
import { sessionOptions } from '../../lib/session';
import clientPromise from '../../lib/mongodb';
import { User } from '../../types';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
<<<<<<< HEAD
  console.log('API route hit');
  if (req.method === 'POST') {
    console.log('Handling POST request');
    try {
      const { idea, name, email, projectType, budget, features } = req.body;
      console.log('Request body:', req.body);

      // Basic validation
      if (!idea || !name || !email) {
        console.log('Missing required fields');
=======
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
>>>>>>> master
        return res.status(400).json({ message: 'Missing required fields' });
      }

      const client = await clientPromise;
      const db = client.db("my-digital-atelier");

      const newIdea = {
<<<<<<< HEAD
        id: new Date().toISOString(),
        idea,
        name,
        email,
        projectType,
        budget,
        features,
=======
        owner: userEmail,
        idea,
        projectType,
>>>>>>> master
        createdAt: new Date(),
      };
      console.log('New idea:', newIdea);

<<<<<<< HEAD
      const filePath = path.join(process.cwd(), 'data', 'ideas.json');
      console.log('File path:', filePath);

      const fileData = await fs.readFile(filePath, 'utf-8');
      console.log('Read file successfully');
      const data = JSON.parse(fileData);
      console.log('Parsed file data');

      data.push(newIdea);
      console.log('Pushed new idea to data');

      await fs.writeFile(filePath, JSON.stringify(data, null, 2));
      console.log('Wrote to file successfully');

      res.status(201).json({ message: 'Idea submitted successfully!', idea: newIdea });
      console.log('Sent success response');
=======
      const result = await db.collection('ideas').insertOne(newIdea);

      res.status(201).json({ message: 'Idea submitted successfully!', idea: { ...newIdea, _id: result.insertedId } });
>>>>>>> master
    } catch (e) {
      console.error('Error in API route:', e);
      res.status(500).json({ message: 'Something went wrong' });
    }
  } else {
<<<<<<< HEAD
    console.log(`Method ${req.method} not allowed`);
    res.setHeader('Allow', ['POST']);
=======
    res.setHeader('Allow', ['GET', 'POST']);
>>>>>>> master
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
