# MongoDB Basic Practice Task

## Objective

Understand MongoDB basics by practicing database setup, CRUD commands, query operators, and a real-world Library System use case.

## 1. Database & Collection Setup

MongoDB creates a database when data is first stored in it.

```javascript
use studentDB
db.createCollection("students")
show collections
```

## 2. Insert Operations

Insert one student document:

```javascript
db.students.insertOne({
  name: "Asha Sharma",
  age: 21,
  course: "MERN Stack",
  status: "active"
})
```

Insert multiple student documents:

```javascript
db.students.insertMany([
  {
    name: "Rahul Mehta",
    age: 22,
    course: "MERN Stack",
    status: "active"
  },
  {
    name: "Neha Singh",
    age: 20,
    course: "Data Analytics",
    status: "active"
  },
  {
    name: "Karan Patel",
    age: 24,
    course: "Python",
    status: "completed"
  }
])
```

## 3. Read Operations

Fetch all documents:

```javascript
db.students.find()
db.students.find().pretty()
```

Fetch students enrolled in MERN Stack:

```javascript
db.students.find({ course: "MERN Stack" })
```

## 4. Update Operations

Update a single student:

```javascript
db.students.updateOne(
  { name: "Asha Sharma" },
  { $set: { status: "completed" } }
)
```

Update multiple students:

```javascript
db.students.updateMany(
  { course: "MERN Stack" },
  { $set: { status: "in-progress" } }
)
```

## 5. Delete Operations

Delete one document:

```javascript
db.students.deleteOne({ name: "Karan Patel" })
```

Delete all documents in the collection for practice:

```javascript
db.students.deleteMany({})
```

## 6. Query Operators

Greater than:

```javascript
db.students.find({ age: { $gt: 21 } })
```

Less than:

```javascript
db.students.find({ age: { $lt: 23 } })
```

Match values from a list:

```javascript
db.students.find({ course: { $in: ["MERN Stack", "Python"] } })
```

All conditions must match:

```javascript
db.students.find({
  $and: [
    { course: "MERN Stack" },
    { status: "active" }
  ]
})
```

At least one condition must match:

```javascript
db.students.find({
  $or: [
    { course: "Python" },
    { age: { $lt: 21 } }
  ]
})
```

Check whether a field exists:

```javascript
db.students.find({ status: { $exists: true } })
```

Combined query:

```javascript
db.students.find({
  $and: [
    { age: { $gt: 20 } },
    { course: { $in: ["MERN Stack", "Python"] } },
    { status: { $exists: true } }
  ]
})
```

## 7. Use Case: Library System

A library can store books as documents. Each book has a title, author, category, availability status, and copies count.

Database: `libraryDB`

Collection: `books`

Insert books:

```javascript
use libraryDB
db.books.insertMany([
  {
    title: "Clean Code",
    author: "Robert C. Martin",
    category: "Programming",
    available: true,
    copies: 4
  },
  {
    title: "Atomic Habits",
    author: "James Clear",
    category: "Self Help",
    available: true,
    copies: 6
  },
  {
    title: "The Pragmatic Programmer",
    author: "Andrew Hunt",
    category: "Programming",
    available: false,
    copies: 0
  }
])
```

Update a book after borrowing:

```javascript
db.books.updateOne(
  { title: "Atomic Habits" },
  { $set: { copies: 5, available: true } }
)
```

Search available programming books:

```javascript
db.books.find({
  $and: [
    { category: "Programming" },
    { available: true },
    { copies: { $gt: 0 } }
  ]
})
```

## Outcome

This practice demonstrates how to create a MongoDB database and collection, insert documents, read data with filters, update one or many documents, delete data, use common query operators, and apply the same ideas to a real Library System.
