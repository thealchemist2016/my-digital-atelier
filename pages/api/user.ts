import type { NextApiRequest, NextApiResponse } from 'next';
import { getIronSession, IronSession } from 'iron-session';
import { sessionOptions } from '../../lib/session';
import { User } from '../../types';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  const session: IronSession<{ user?: User & { isAuthenticated: boolean } }> = await getIronSession(
    req,
    res,
    sessionOptions
  );
  if (session.user) {
    res.status(200).json(session.user);
  } else {
    res.status(200).json({ isAuthenticated: false });
  }
}
