import type { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs/promises';
import path from 'path';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  console.log('API route hit');
  if (req.method === 'POST') {
    console.log('Handling POST request');
    try {
      const { idea, name, email, projectType, budget, features } = req.body;
      console.log('Request body:', req.body);

      // Basic validation
      if (!idea || !name || !email) {
        console.log('Missing required fields');
        return res.status(400).json({ message: 'Missing required fields' });
      }

      const newIdea = {
        id: new Date().toISOString(),
        idea,
        name,
        email,
        projectType,
        budget,
        features,
        createdAt: new Date(),
      };
      console.log('New idea:', newIdea);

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
    } catch (e) {
      console.error('Error in API route:', e);
      res.status(500).json({ message: 'Something went wrong' });
    }
  } else {
    console.log(`Method ${req.method} not allowed`);
    res.setHeader('Allow', ['POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
