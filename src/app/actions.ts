'use server';

import { prisma } from '@/lib/prisma';
import { revalidatePath } from 'next/cache';

export async function createTweet(content: string) {
    // In a real app, we would get the authenticated user's ID.
    // For now, we'll use the seeded 'antigravity' user.
    const user = await prisma.user.findUnique({
        where: { username: 'antigravity' },
    });

    if (!user) throw new Error('User not found');

    await prisma.tweet.create({
        data: {
            content,
            authorId: user.id,
        },
    });

    revalidatePath('/');
}

export async function getTweets() {
    return await prisma.tweet.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            author: true,
            _count: {
                select: { likes: true },
            },
        },
    });
}
