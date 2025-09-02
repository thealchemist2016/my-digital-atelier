import type { NextApiRequest, NextApiResponse } from 'next';
import { getIronSession } from 'iron-session';
import { sessionOptions } from '../../lib/session';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const session = await getIronSession(req, res, sessionOptions);
  if (session.user) {
    res.status(200).json(session.user);
  } else {
    res.status(200).json({ isAuthenticated: false });
  }
}
