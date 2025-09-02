import type { NextApiRequest, NextApiResponse } from 'next';
import fs from 'fs/promises';
import path from 'path';

const filePath = path.join(process.cwd(), 'data', 'users.json');

async function getUsers() {
  const fileData = await fs.readFile(filePath, 'utf-8');
  return JSON.parse(fileData);
}

async function saveUsers(users: any) {
  await fs.writeFile(filePath, JSON.stringify(users, null, 2));
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  // In a real app, you would get the user ID from the session
  const userId = 'test@example.com'; // Hardcoded for now

  if (req.method === 'GET') {
    try {
      const users = await getUsers();
      const user = users.find((u: any) => u.email === userId);
      if (user && user.wakatimeApiKey) {
        res.status(200).json({ apiKey: user.wakatimeApiKey });
      } else {
        res.status(200).json({ apiKey: '' });
      }
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Something went wrong' });
    }
  } else if (req.method === 'POST') {
    try {
      const { apiKey } = req.body;
      if (!apiKey) {
        return res.status(400).json({ message: 'API key is required' });
      }

      const users = await getUsers();
      const userIndex = users.findIndex((u: any) => u.email === userId);

      if (userIndex !== -1) {
        users[userIndex].wakatimeApiKey = apiKey;
        await saveUsers(users);
        res.status(200).json({ message: 'API key saved successfully' });
      } else {
        res.status(404).json({ message: 'User not found' });
      }
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Something went wrong' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
