const mongoose = require('mongoose');
const path = require('path');
const Book = require('./src/books/book.model');

require('dotenv').config({ path: path.join(__dirname, '.env') });

const genreMeta = {
    business: {
        label: 'Business',
        coverColor: '#1A73E8',
        pitch: 'A practical guide to business, startups, investment, and leadership.'
    },
    fiction: {
        label: 'Fiction',
        coverColor: '#673AB7',
        pitch: 'Engaging fictional stories with deep characters and social themes.'
    },
    horror: {
        label: 'Horror',
        coverColor: '#202124',
        pitch: 'Thrilling and mysterious stories full of fear and suspense.'
    },
    adventure: {
        label: 'Adventure',
        coverColor: '#34A853',
        pitch: 'Fast-paced stories of travel, exploration, and courage.'
    },
    romance: {
        label: 'Romance',
        coverColor: '#EA4335',
        pitch: 'Emotional stories about love, relationships, and human connection.'
    },
    science: {
        label: 'Science',
        coverColor: '#00ACC1',
        pitch: 'Easy-to-understand explanations of science, space, and technology.'
    },
    'self-help': {
        label: 'Self Help',
        coverColor: '#FBBC04',
        pitch: 'Practical guidance on habits, mindset, focus, and self-improvement.'
    },
    biography: {
        label: 'Biography',
        coverColor: '#795548',
        pitch: 'Inspiring life stories of great personalities and their achievements.'
    }
};

const genreCatalog = {
    business: [
        'Business Sutra|Devdutt Pattanaik',
        'Corporate Chanakya|Radhakrishnan Pillai',
        'Rich Dad Poor Dad|Robert T. Kiyosaki',
        'Think and Grow Rich|Napoleon Hill',
        'The Psychology of Money|Morgan Housel'
    ],
    fiction: [
        'Godaan|Munshi Premchand',
        'Gaban|Munshi Premchand',
        'Nirmala|Munshi Premchand',
        'Sevasadan|Munshi Premchand',
        'Gunahon Ka Devta|Dharamvir Bharati'
    ],
    horror: [
        'Dracula|Bram Stoker',
        'Frankenstein|Mary Shelley',
        'Vetal Pachisi|Folktale',
        'Bhootnath|Devaki Nandan Khatri',
        'Night of the Cremation Ground|HindiReads Editor'
    ],
    adventure: [
        'Chandrakanta Santati|Devaki Nandan Khatri',
        'Adventures of Sinbad|Folktale',
        'Robinson Crusoe|Daniel Defoe',
        'Around the World in 80 Days|Jules Verne',
        'Gulliver Travels|Jonathan Swift'
    ],
    romance: [
        'Devdas|Sarat Chandra Chattopadhyay',
        'Parineeta|Sarat Chandra Chattopadhyay',
        'Gunahon Ka Devta|Dharamvir Bharati',
        'Premashram|Munshi Premchand',
        'Usne Kaha Tha|Chandradhar Sharma Guleri'
    ],
    science: [
        'A Brief History of Time|Stephen Hawking',
        'Universe|Carl Sagan',
        'Cosmos|Carl Sagan'
    ],
    'self-help': [
        'You Can Win|Shiv Khera',
        'How to Win Friends and Influence People|Dale Carnegie',
        'Atomic Habits|James Clear',
        'Ikigai|Hector Garcia',
        'The Secret|Rhonda Byrne'
    ],
    biography: [
        'Wings of Fire|A.P.J. Abdul Kalam',
        'The Story of My Experiments with Truth|Mahatma Gandhi',
        'Swami Vivekananda|Romain Rolland',
        'Dr. Ambedkar Life and Mission|Dhananjay Keer',
        'Bhagat Singh|Chaman Lal'
    ]
};

const realImages = [
    'godaan.jpg',
    'gaban.jpg',
    'nirmala.jpg',
    'sevasadan.jpg',
    'dracula.jpg',
    'bhootnath.jpg',
    'rich-dad-poor-dad.jpg',
    'corporate-chanakya.jpg',
    'wings-of-fire.jpg',
    'you-can-win.jpg',
    'atomic-habits.jpg',
    'cosmos.jpg',
    'a-brief-history-of-time.jpg',
    'swami-vivekananda.jpg',
    'bhagat-singh.jpg',
    'dr-ambedkar-life-and-mission.jpg',
    'devdas.jpg',
    'gunahon-ka-devta.jpg',
    'parineeta.jpg',
    'premashram.jpg',
    'business-sutra.jpg',
    'chandrakanta-santati.jpg',
    'universe.jpg',
    'usne-kaha-tha.jpg',
    'vetal-pachisi.jpg',
    'the-psychology-of-money.jpg',
    'think-and-grow-rich.jpg',
    'night-of-the-cremation-ground.jpg',
    'how-to-win-friends-and-influence-people.jpg',
    'ikigai.jpg',
    'the-secret.jpg',
    'the-story-of-my-experiments-with-truth.jpg'
];

const books = Object.entries(genreCatalog).flatMap(([category, entries], genreIndex) => {
    const meta = genreMeta[category];

    return entries.map((entry, index) => {
        const [title, author] = entry.split('|');
        const newPrice = 179 + ((genreIndex * 43 + index * 29) % 520);
        const oldPrice = newPrice + Math.round(newPrice * 0.38);
        const imageIndex = (genreIndex * 5 + index) % realImages.length;

        return {
            title,
            author,
            description: `${title} - ${meta.pitch}`,
            category,
            language: 'English',
            publisher: 'HindiReads',
            pages: 160 + ((genreIndex * 17 + index * 23) % 300),
            stock: 12 + ((genreIndex * 5 + index * 3) % 50),
            coverImage: title.toLowerCase().replace(/[^a-z0-9\s]/g, '').replace(/\s+/g, '-') + '.jpg',
            coverColor: meta.coverColor,
            trending: index < 2 || index % 5 === 0,
            oldPrice,
            newPrice
        };
    });
});

async function seedBooks() {
    try {
        if (!process.env.DB_URL) {
            throw new Error('DB_URL is missing in backend/.env');
        }

        await mongoose.connect(process.env.DB_URL, { serverSelectionTimeoutMS: 15000 });
        console.log('Connected to MongoDB');

        await Book.deleteMany({});
        console.log('Cleared existing books');

        await Book.insertMany(books);
        console.log(`Successfully added ${books.length} Hindi books to the database with ${realImages.length} unique covers.`);

        await mongoose.disconnect();
        console.log('Disconnected from MongoDB');
        process.exit(0);
    } catch (error) {
        console.error('Error seeding books:', error);
        process.exit(1);
    }
}

seedBooks();
