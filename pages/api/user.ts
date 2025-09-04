import type { NextApiRequest, NextApiResponse } from 'next';


export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {

  if (session.user) {
    res.status(200).json(session.user);
  } else {
    res.status(200).json({ isAuthenticated: false });
  }
}
