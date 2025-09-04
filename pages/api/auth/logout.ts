import type { NextApiRequest, NextApiResponse } from 'next';


export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {

  session.destroy();
  res.status(200).json({ message: 'Logout successful' });
}
