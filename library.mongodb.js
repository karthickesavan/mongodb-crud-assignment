// Real-world use case: Library Management System
// Select the database and create/select the books collection.
use libraryDB;

// Create collection (skip if it already exists)
db.createCollection("books");

// Insert sample books
db.books.insertMany([
  { title: "Atomic Habits", author: "James Clear", category: "Self Help", price: 450, availability: "available" },
  { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", category: "Finance", price: 350, availability: "available" },
  { title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", price: 300, availability: "borrowed" }
]);

// Search/read
db.books.find({});
db.books.find({ category: "Self Help" });
db.books.find({ price: { $lt: 400 } });
db.books.find({ availability: "available" });

// Update: mark a book as borrowed
db.books.updateOne(
  { title: "Atomic Habits" },
  { $set: { availability: "borrowed" } }
);

// Update multiple books (example: set all Finance books to available)
db.books.updateMany(
  { category: "Finance" },
  { $set: { availability: "available" } }
);

// Delete one book
db.books.deleteOne({ title: "Rich Dad Poor Dad" });

// DANGER: For disposable practice only. Deletes all book documents.
// db.books.deleteMany({});
