import type { NextApiRequest, NextApiResponse } from 'next';
import { getIronSession, IronSession } from 'iron-session';
import { sessionOptions } from '../../../lib/session';
import { getUserWakaTimeApiKey, updateUserWakaTimeApiKey } from '../../../lib/db';
import { User } from '../../../types';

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
      const apiKey = await getUserWakaTimeApiKey(userEmail);
      res.status(200).json({ apiKey: apiKey || '' });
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

      const success = await updateUserWakaTimeApiKey(userEmail, apiKey);

      if (success) {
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
