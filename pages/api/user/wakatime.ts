import type { NextApiRequest, NextApiResponse } from 'next';


export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {


  if (!session.user?.isAuthenticated) {
    return res.status(401).json({ message: 'Unauthorized' });
  }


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
