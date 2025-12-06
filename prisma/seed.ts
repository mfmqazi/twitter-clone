import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    // Create a user
    const user = await prisma.user.upsert({
        where: { username: 'antigravity' },
        update: {},
        create: {
            name: 'Antigravity',
            username: 'antigravity',
            image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=antigravity',
            tweets: {
                create: [
                    {
                        content: 'Hello world! This is my first tweet on this Twitter clone.',
                    },
                    {
                        content: 'Building this app with Next.js and Prisma is fun!',
                    },
                ],
            },
        },
    })

    const user2 = await prisma.user.upsert({
        where: { username: 'elonmusk' },
        update: {},
        create: {
            name: 'Elon Musk',
            username: 'elonmusk',
            image: 'https://api.dicebear.com/7.x/avataaars/svg?seed=elon',
            tweets: {
                create: [
                    {
                        content: 'Rocket to Mars! 🚀',
                    },
                ],
            },
        },
    })

    console.log({ user, user2 })
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
