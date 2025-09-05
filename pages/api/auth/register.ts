import type { NextApiRequest, NextApiResponse } from 'next';
import { createUser } from '../../../lib/db';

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

    await createUser(email, password);

    res.status(201).json({ message: 'User created successfully' });
  } catch (error) {
    console.error(error);
    if (error instanceof Error && error.message === 'User already exists') {
        return res.status(409).json({ message: 'User already exists' });
    }
    res.status(500).json({ message: 'Something went wrong' });
  }
}
