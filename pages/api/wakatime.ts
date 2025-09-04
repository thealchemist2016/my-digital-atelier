import type { NextApiRequest, NextApiResponse } from 'next';
import { getIronSession, IronSession } from 'iron-session';
import { sessionOptions } from '../../lib/session';
import { getUserWakaTimeApiKey } from '../../lib/db';
import { User } from '../../types';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  const session: IronSession<{ user?: User & { isAuthenticated: boolean } }> = await getIronSession(
    req,
    res,
    sessionOptions
  );
  if (!session.user?.isAuthenticated) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  try {
    const WAKATIME_API_KEY = await getUserWakaTimeApiKey(session.user.email);

    if (!WAKATIME_API_KEY) {
      return res.status(400).json({ message: 'WakaTime API key not configured for this user.' });
    }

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
