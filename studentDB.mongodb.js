// MongoDB CRUD Assignment: Student Database
// Run these commands in mongosh, or use the MongoDB Compass query interface where applicable.

// 1. Select/create database and collection
use studentDB;

// Create the collection (if it already exists, skip this command)
db.createCollection("students");

// 2. Insert one document
// (Run only once; duplicate data may be inserted if you rerun this section.)
db.students.insertOne({
  name: "Karthick",
  age: 25,
  course: "MERN Stack",
  status: "ongoing"
});

// 3. Insert multiple documents
db.students.insertMany([
  { name: "Arun", age: 21, course: "MERN Stack", status: "ongoing" },
  { name: "Priya", age: 22, course: "Python", status: "completed" },
  { name: "Rahul", age: 23, course: "MERN Stack", status: "ongoing" },
  { name: "Divya", age: 20, course: "Java", status: "completed" },
  { name: "Vijay", age: 24, course: "MERN Stack", status: "completed" }
]);

// 4. Read operations
db.students.find({});                         // All documents
db.students.find({ course: "MERN Stack" });  // Filter by course
db.students.find({ name: "Arun" });          // Filter by name
db.students.find({ status: "completed" });   // Filter by status

// 5. Update operations
db.students.updateOne(
  { name: "Arun" },
  { $set: { status: "completed" } }
);

db.students.updateMany(
  { course: "MERN Stack" },
  { $set: { status: "ongoing" } }
);

// 6. Query operators
db.students.find({ age: { $gt: 22 } });
db.students.find({ age: { $lt: 22 } });
db.students.find({ course: { $in: ["MERN Stack", "Python"] } });
db.students.find({ $and: [{ age: { $gt: 20 } }, { status: "completed" }] });
db.students.find({ $or: [{ course: "Python" }, { status: "completed" }] });
db.students.find({ course: { $exists: true } });

// 7. Delete operations
db.students.deleteOne({ name: "Divya" });

// DANGER: Uncomment only in a disposable practice database if you intentionally
// want to delete every student document. This cannot be undone easily.
// db.students.deleteMany({});
