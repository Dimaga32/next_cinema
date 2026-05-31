import "dotenv/config";
import {PrismaClient} from "./generated/prisma/client.ts";
import {PrismaPg} from "@prisma/adapter-pg";

const connect = `postgresql://${process.env.DB_USER??""}:${process.env.DB_PASS??""}@localhost:${process.env.DB_PORT??""}/${process.env.DB_NAME??""}`

const adapter = new PrismaPg({
    connectionString: connect,
});

const prisma = new PrismaClient({ adapter });

async function main() {
    await prisma.users.upsert({
        where: { userEmail: 'admin@example.com' },
        update: {},
        create: {
            userName: 'Admin User',
            userEmail: 'admin@example.com',
            userRole: 'admin',
            userVerified: true,
            userPasswordHash: '$2b$12$UbnSt5HOHLPp6lMeKNBhku1lZbU/kJJRKmSlKq7QOexQ7M6KvE3a2', //11111111
            userHref: 'defaultUserHref.png',
        },
    })

    const sessionsData = [
        // 1 Interstellar
        {
            sessionFilmName: 'Interstellar',
            sessionDescription: 'Sci-fi about space and black holes',
            sessionHall: 1,
            sessionStatus: 'will_go',
            sessionPlaces: [
                [true, true, true, true, true],
                [true, true, true, true, true],
                [true, true, true, true, true],
            ],
            sessionDataTime: '10:30 2025-11-29',
            sessionTicketPrice: 500,
            sessionPngHref:"/uploads/interstellar.webp"
        },

        // 2 Inception
        {
            sessionFilmName: 'Inception',
            sessionDescription: 'Thriller with shared dreams',
            sessionHall: 2,
            sessionStatus: 'goes',
            sessionPlaces: [
                [true, true, false, false, false],
                [true, true, true, false, false],
                [true, true, true, true, false],
            ],
            sessionDataTime: '13:00 2025-11-29',
            sessionTicketPrice: 400,
        },

        // 3 The Matrix
        {
            sessionFilmName: 'The Matrix',
            sessionDescription: 'Classic cyberpunk action',
            sessionHall: 1,
            sessionStatus: 'went',
            sessionPlaces: [
                [false, false, false, false, false],
                [true, true, false, false, false],
                [true, true, true, false, false],
            ],
            sessionDataTime: '18:45 2025-11-28',
            sessionTicketPrice: 300,
        },

        // 4 Dune
        {
            sessionFilmName: 'Dune',
            sessionDescription: 'Epic saga on Arrakis',
            sessionHall: 3,
            sessionStatus: 'will_go',
            sessionPlaces: [
                [true, true, true, true, true],
                [true, false, false, false, true],
                [true, true, true, true, true],
            ],
            sessionDataTime: '20:15 2025-11-29',
            sessionTicketPrice: 500,
        },

        // 5 Oppenheimer
        {
            sessionFilmName: 'Oppenheimer',
            sessionDescription: 'Biopic about J. Robert Oppenheimer',
            sessionHall: 2,
            sessionStatus: 'goes',
            sessionPlaces: [
                [true, true, true, true, true],
                [true, true, true, true, true],
                [false, false, false, false, false],
            ],
            sessionDataTime: '16:10 2025-11-29',
            sessionTicketPrice: 400,
        },

        // 6 Barbie
        {
            sessionFilmName: 'Barbie',
            sessionDescription: 'Comedy fantasy film',
            sessionHall: 1,
            sessionStatus: 'went',
            sessionPlaces: [
                [true, false, true, false, true],
                [true, true, true, true, true],
                [true, false, true, false, true],
            ],
            sessionDataTime: '14:00 2025-11-28',
            sessionTicketPrice: 700,
        },

        // 7 Avatar 2
        {
            sessionFilmName: 'Avatar 2',
            sessionDescription: 'Underwater world of Pandora',
            sessionHall: 3,
            sessionStatus: 'will_go',
            sessionPlaces: [
                [true, true, true, true, true],
                [true, true, false, true, true],
                [true, true, true, true, true],
            ],
            sessionDataTime: '11:20 2025-11-30',
            sessionTicketPrice: 1000,
        },

        // 8 Tenet
        {
            sessionFilmName: 'Tenet',
            sessionDescription: 'Time-inversion action film',
            sessionHall: 2,
            sessionStatus: 'goes',
            sessionPlaces: [
                [false, true, true, true, false],
                [false, true, true, true, false],
                [false, true, true, true, false],
            ],
            sessionDataTime: '21:40 2025-11-29',
            sessionTicketPrice: 250,
        },

        // 9 Spider-Man: No Way Home
        {
            sessionFilmName: 'Spider-Man: No Way Home',
            sessionDescription: 'Superhero multiverse story',
            sessionHall: 1,
            sessionStatus: 'went',
            sessionPlaces: [
                [true, true, true, true, true],
                [true, true, true, true, true],
                [true, true, true, true, true],
            ],
            sessionDataTime: '09:05 2025-11-28',
            sessionTicketPrice: 600,
        },

        // 10 The Dark Knight
        {
            sessionFilmName: 'The Dark Knight',
            sessionDescription: 'Batman vs Joker',
            sessionHall: 3,
            sessionStatus: 'will_go',
            sessionPlaces: [
                [true, true, true, false, false],
                [true, true, true, true, false],
                [true, true, true, true, true],
            ],
            sessionDataTime: '19:30 2025-11-30',
            sessionTicketPrice: 550,
        },
    ] as const

    for (const data of sessionsData) {
        await prisma.sessions.create({ data });
    }
}

main()
    .then(async () => {
        console.log('Seeding finished');
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error('Seeding error:', e);
        await prisma.$disconnect();
        process.exit(1);
    });