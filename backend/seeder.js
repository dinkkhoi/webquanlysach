const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

// Load env vars
dotenv.config();

// Load models
const Book = require('./models/Book');
const User = require('./models/User');
const Review = require('./models/Review');

const books = [
  {
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    category: 'Fiction',
    price: 15.99,
    description: 'A novel about the American dream and the roaring twenties. Follows the life of mysterious millionaire Jay Gatsby and his quixotic passion and obsession with the beautiful former debutante Daisy Buchanan.',
    imageUrl: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400'
  },
  {
    title: 'Clean Code',
    author: 'Robert C. Martin',
    category: 'Technology',
    price: 45.00,
    description: 'Even bad code can function. But if code isn’t clean, it can bring a development organization to its knees. Every year, countless hours and significant resources are lost because of poorly written code.',
    imageUrl: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=400'
  },
  {
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    category: 'Non-Fiction',
    price: 22.50,
    description: '100,000 years ago, at least six human species inhabited the earth. Today there is just one. Us. Homo sapiens. How did our species succeed in the battle for dominance?',
    imageUrl: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=400'
  },
  {
    title: 'Dune',
    author: 'Frank Herbert',
    category: 'Science',
    price: 18.99,
    description: 'Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the "spice" melange.',
    imageUrl: 'https://images.unsplash.com/photo-1629196914275-ca2c124028ce?auto=format&fit=crop&q=80&w=400'
  }
];

const importData = async () => {
  try {
    // Connect to DB directly
    await mongoose.connect('mongodb://127.0.0.1:27017/webquanlysach');

    await Book.deleteMany();
    await User.deleteMany();
    await Review.deleteMany();

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash('123456', salt);

    await User.create({
      name: 'Admin Manager',
      email: 'admin@book.com',
      password: hashedPassword,
      role: 'admin'
    });

    await User.create({
      name: 'Normal User',
      email: 'user@book.com',
      password: hashedPassword,
      role: 'user'
    });

    await Book.insertMany(books);

    console.log('Dummy Data Imported Successfully!');
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
};

importData();
