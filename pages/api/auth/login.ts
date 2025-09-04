import type { NextApiRequest, NextApiResponse } from 'next';
import { getIronSession, IronSession } from 'iron-session';
import { sessionOptions } from '../../../lib/session';
import bcrypt from 'bcrypt';
import { findUserByEmailWithPassword } from '../../../lib/db';
import { User } from '../../../types';

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).end(`Method ${req.method} Not Allowed`);
  }

  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const user = await findUserByEmailWithPassword(email);

    if (user && user.password && (await bcrypt.compare(password, user.password))) {
      const session: IronSession<{ user?: User & { isAuthenticated: boolean } }> = await getIronSession(
        req,
        res,
        sessionOptions
      );
      session.user = {
        _id: user._id,
        email: user.email,
        isAuthenticated: true,
      };
      await session.save();
      res.status(200).json({ message: 'Login successful' });
    } else {
      res.status(401).json({ message: 'Invalid credentials' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Something went wrong' });
  }
}
