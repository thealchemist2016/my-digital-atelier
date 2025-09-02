import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  try {
    // IMPORTANT: Replace with a real API key from the user's profile later
    const WAKATIME_API_KEY = process.env.WAKATIME_API_KEY || 'waka_...'; // Hardcoded for now

    if (WAKATIME_API_KEY === 'waka_...') {
        return res.status(400).json({ message: 'WakaTime API key not configured.' });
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
