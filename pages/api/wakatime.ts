import type { NextApiRequest, NextApiResponse } from 'next';
import { getIronSession } from 'iron-session';
import { sessionOptions } from '../../lib/session';
import fs from 'fs/promises';
import path from 'path';

const userDbPath = path.join(process.cwd(), 'data', 'users.json');

async function getUsers() {
  const fileData = await fs.readFile(userDbPath, 'utf-8');
  return JSON.parse(fileData);
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  const session = await getIronSession(req, res, sessionOptions);
  if (!session.user?.isAuthenticated) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const users = await getUsers();
    const user = users.find((u: any) => u.email === session.user?.email);

    if (!user || !user.wakatimeApiKey) {
      return res.status(400).json({ message: 'WakaTime API key not configured for this user.' });
    }

    const WAKATIME_API_KEY = user.wakatimeApiKey;

    const today = new Date();
    const startDate = new Date();
    startDate.setDate(today.getDate() - 7);

    const formatDate = (date: Date) => date.toISOString().split('T')[0];

    const apiUrl = `https://wakatime.com/api/v1/users/current/summaries?start=${formatDate(startDate)}&end=${formatDate(today)}`;

    const response = await fetch(apiUrl, {
      headers: {
        'Authorization': `Basic ${Buffer.from(WAKATIME_API_KEY).toString('base64')}`
      }
    });

    if (!response.ok) {
        const errorText = await response.text();
        console.error('WakaTime API Error:', errorText);
        throw new Error(`WakaTime API responded with status: ${response.status}`);
    }

    const data = await response.json();
    res.status(200).json(data);

  } catch (error) {
    console.error(error);
    if (error instanceof Error) {
        res.status(500).json({ message: error.message });
    } else {
        res.status(500).json({ message: 'An unknown error occurred' });
    }
  }
}
