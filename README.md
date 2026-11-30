# MongoDB CRUD Assignment

A beginner-friendly MongoDB practice project demonstrating database and collection setup, insert, read, update, delete (CRUD), query operators, and a Library Management System use case.

## Requirements
- MongoDB Community Server
- MongoDB Compass (GUI) and/or `mongosh` (MongoDB Shell)

## Project files
- `studentDB.mongodb.js` — student database setup and CRUD/query-operator examples.
- `library.mongodb.js` — a simple library use case with insert, search, update, and delete examples.

## Concepts
- **Database:** A container for related collections.
- **Collection:** A group of documents.
- **Document:** A record stored in BSON, represented in a JSON-like format.
- **CRUD:** Create, Read, Update, Delete.
- **Query operators:** `$gt`, `$lt`, `$in`, `$and`, `$or`, `$exists`.

## Running the scripts
1. Install MongoDB Community Server and ensure the MongoDB service is running.
2. Open `mongosh`.
3. Copy and run commands from `studentDB.mongodb.js` in order, or paste sections individually.
4. For the Library System, run commands from `library.mongodb.js` in order.

> **Important:** `insertOne` / `insertMany` can create duplicate records if rerun. The collection-creation commands may report an error if the collection already exists; in that case, skip the creation command and continue.
>
> The `deleteMany({})` examples are commented out. They delete all documents in the collection. Uncomment only in a disposable practice database when you deliberately want to clear it.

## CRUD examples

### Create
```javascript
db.students.insertOne({ name: "Arun", age: 21, course: "MERN Stack", status: "ongoing" });
```

### Read
```javascript
db.students.find({ course: "MERN Stack" });
```

### Update
```javascript
db.students.updateOne({ name: "Arun" }, { $set: { status: "completed" } });
```

### Delete
```javascript
db.students.deleteOne({ name: "Divya" });
```

## Query operators
```javascript
db.students.find({ age: { $gt: 22 } });
db.students.find({ age: { $lt: 22 } });
db.students.find({ course: { $in: ["MERN Stack", "Python"] } });
db.students.find({ $and: [{ age: { $gt: 20 } }, { status: "completed" }] });
db.students.find({ $or: [{ course: "Python" }, { status: "completed" }] });
db.students.find({ course: { $exists: true } });
```

## Use case: Library Management System
The library example stores books with title, author, category, price, and availability. It demonstrates listing books, filtering by category/price/availability, updating availability when a book is borrowed, and deleting a sample record.

## Conclusion
This practice project demonstrates how MongoDB databases and collections are organized, how documents are created and queried, how records are updated and deleted, and how query operators can filter data. The Library Management System applies these operations to a simple real-world scenario.
