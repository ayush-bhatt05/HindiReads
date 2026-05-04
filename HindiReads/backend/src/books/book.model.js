const mongoose =  require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    description:  {
        type: String,
        required: true,
    },
    author: {
        type: String,
        required: true,
        default: "Hindi Library",
    },
    category:  {
        type: String,
        required: true,
    },
    language: {
        type: String,
        default: "Hindi",
    },
    publisher: {
        type: String,
        default: "HindiReads",
    },
    pages: {
        type: Number,
        default: 240,
    },
    stock: {
        type: Number,
        default: 25,
    },
    coverColor: {
        type: String,
        default: "#1A73E8",
    },
    trending: {
        type: Boolean,
        required: true,
    },
    coverImage: {
        type: String,
        required: true,
    },
    oldPrice: {
        type: Number,
        required: true,
    },
newPrice: {
        type: Number,
        required: true,
    },
reviews: [{
        user: { type: String, default: 'Anonymous' },
        rating: { type: Number, required: true, min: 1, max: 5 },
        comment: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
        replies: [{
            user: { type: String, default: 'Admin' },
            comment: { type: String, required: true },
            createdAt: { type: Date, default: Date.now }
        }]
    }],
    createdAt: {
        type: Date,
        default: Date.now,
    }
  }, {
    timestamps: true,
  });

  const Book = mongoose.model('Book', bookSchema);

  module.exports = Book;
