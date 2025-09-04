import clientPromise from './mongodb';
import bcrypt from 'bcrypt';
import { User } from '../types';

export async function createUser(email: string, password: string): Promise<void> {
    const client = await clientPromise;
    const db = client.db("my-digital-atelier");

    const existingUser = await db.collection('users').findOne({ email });
    if (existingUser) {
        throw new Error('User already exists');
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await db.collection('users').insertOne({
        email,
        password: hashedPassword,
    });
}

export async function findUserByEmailWithPassword(email: string): Promise<User | null> {
    const client = await clientPromise;
    const db = client.db("my-digital-atelier");
    const user = await db.collection('users').findOne({ email });
    return user as User | null;
}

export async function updateUserWakaTimeApiKey(email: string, apiKey: string): Promise<boolean> {
    const client = await clientPromise;
    const db = client.db("my-digital-atelier");
    const result = await db.collection('users').updateOne(
        { email },
        { $set: { wakatimeApiKey: apiKey } }
    );
    return result.matchedCount > 0;
}

export async function getUserWakaTimeApiKey(email: string): Promise<string | null> {
    const client = await clientPromise;
    const db = client.db("my-digital-atelier");
    const user = await db.collection('users').findOne({ email });
    return user?.wakatimeApiKey || null;
}
