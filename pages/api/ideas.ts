import type { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs/promises';
import path from 'path';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method === 'POST') {
    try {
      const { idea, name, email, projectType, budget, features } = req.body;

      // Basic validation
      if (!idea || !name || !email || !projectType) {
        return res.status(400).json({ message: 'Missing required fields' });
      }

      const newIdea = {
        id: new Date().toISOString(), // Add a unique ID
        idea,
        name,
        email,
        projectType,
        budget,
        features,
        createdAt: new Date(),
      };

      const filePath = path.join(process.cwd(), 'data', 'ideas.json');

      const fileData = await fs.readFile(filePath, 'utf-8');
      const data = JSON.parse(fileData);

      data.push(newIdea);

      await fs.writeFile(filePath, JSON.stringify(data, null, 2));

      res.status(201).json({ message: 'Idea submitted successfully!', idea: newIdea });
    } catch (e) {
      console.error(e);
      res.status(500).json({ message: 'Something went wrong' });
    }
  } else {
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
