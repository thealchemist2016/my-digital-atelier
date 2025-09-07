import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method === 'GET') {
    const apiKey = process.env.WAKATIME_API_KEY;

    if (!apiKey) {
      return res.status(500).json({ message: 'WakaTime API key not configured' });
    }

    try {
      const today = new Date();
      const startDate = new Date();
      startDate.setDate(today.getDate() - 6); // 7 days ago

      const start = startDate.toISOString().split('T')[0];
      const end = today.toISOString().split('T')[0];

      const response = await fetch(`https://wakatime.com/api/v1/users/current/summaries?start=${start}&end=${end}`, {
        headers: {
          'Authorization': `Basic ${Buffer.from(apiKey).toString('base64')}`
        }
      });

      if (!response.ok) {
        throw new Error(`WakaTime API responded with ${response.status}`);
      }

      const data = await response.json();
      res.status(200).json(data);
    } catch (error) {
      console.error('Error fetching WakaTime data:', error);
      res.status(500).json({ message: 'Failed to fetch WakaTime data' });
    }
  } else {
    res.setHeader('Allow', ['GET']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
