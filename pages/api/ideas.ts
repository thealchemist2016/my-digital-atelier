import type { NextApiRequest, NextApiResponse } from 'next';


const ideasFilePath = path.join(process.cwd(), 'data', 'ideas.json');

async function getIdeas() {
  try {
    const fileData = await fs.readFile(ideasFilePath, 'utf-8');
    return JSON.parse(fileData);
  } catch (error) {
    // If the file doesn't exist, return an empty array
    return [];
  }
}

async function saveIdeas(ideas: any) {
  await fs.writeFile(ideasFilePath, JSON.stringify(ideas, null, 2));
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {


  if (!session.user?.isAuthenticated) {
    return res.status(401).json({ message: 'Unauthorized' });
  }

  const userEmail = session.user.email;

  if (req.method === 'GET') {
    try {

      res.status(200).json(userIdeas);
    } catch (error) {
      console.error(error);
      res.status(500).json({ message: 'Something went wrong' });
    }
  } else if (req.method === 'POST') {
    try {
      const { idea, projectType } = req.body;

      if (!idea || !projectType) {
        return res.status(400).json({ message: 'Missing required fields' });
      }

      const client = await clientPromise;
      const db = client.db("my-digital-atelier");

      const newIdea = {

        owner: userEmail,
        idea,
        projectType,
        createdAt: new Date(),
      };

      res.status(201).json({ message: 'Idea submitted successfully!', idea: { ...newIdea, _id: result.insertedId } });
    } catch (e) {
      console.error(e);
      res.status(500).json({ message: 'Something went wrong' });
    }
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(`Method ${req.method} Not Allowed`);
  }
}
