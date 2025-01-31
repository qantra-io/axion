# School Management System API Documentation

## Overview

This API provides functionality for managing schools, classrooms, and students with **JWT-based authentication** and **role-based access control (RBAC)**.

## Technologies Used

- **Node.js & Express.js** – Backend framework
- **MongoDB & Mongoose** – Database & ODM
- **Redis** – Caching
- **JWT** – Authentication
- **Jest & Supertest** – Testing

---

## **Authentication**

### **User Signup**

**Endpoint:** `POST /api/auth/signup`

**Request Body:**

```json
{
  "name": "Admin",
  "email": "admin@example.com",
  "password": "password",
  "role": "superadmin"
}
```

**Response:**

```json
{
  "message": "User registered successfully!"
}
```

---

### **User Login**

**Endpoint:** `POST /api/auth/login`

**Request Body:**

```json
{
  "email": "admin@example.com",
  "password": "password"
}
```

**Response:**

```json
{
  "token": "JWT_TOKEN"
}
```

---

## **Schools API**

### **Get All Schools**

**Endpoint:** `GET /api/schools`

**Headers:**

```json
{
  "Authorization": "Bearer JWT_TOKEN"
}
```

**Response:**

```json
[
  {
    "_id": "12345",
    "name": "Test School",
    "address": "123 Street Lane"
  }
]
```

---

### **Create a School (Superadmin Only)**

**Endpoint:** `POST /api/schools`

**Headers:**

```json
{
  "Authorization": "Bearer JWT_TOKEN"
}
```

**Request Body:**

```json
{
  "name": "New School",
  "address": "456 Education Ave"
}
```

**Response:**

```json
{
  "_id": "67890",
  "name": "New School",
  "address": "456 Education Ave"
}
```

---

## **Classrooms API**

### **Get All Classrooms**

**Endpoint:** `GET /api/classrooms`

**Headers:**

```json
{
  "Authorization": "Bearer JWT_TOKEN"
}
```

**Response:**

```json
[
  {
    "_id": "abc123",
    "school": "12345",
    "name": "Class 1",
    "capacity": 30
  }
]
```

---

### **Create a Classroom**

**Endpoint:** `POST /api/classrooms`

**Headers:**

```json
{
  "Authorization": "Bearer JWT_TOKEN"
}
```

**Request Body:**

```json
{
  "school": "12345",
  "name": "Class 2",
  "capacity": 25
}
```

**Response:**

```json
{
  "_id": "def456",
  "school": "12345",
  "name": "Class 2",
  "capacity": 25
}
```

---

## **Students API**

### **Get All Students**

**Endpoint:** `GET /api/students`

**Headers:**

```json
{
  "Authorization": "Bearer JWT_TOKEN"
}
```

**Response:**

```json
[
  {
    "_id": "stu789",
    "classroom": "abc123",
    "name": "John Doe",
    "age": 12
  }
]
```

---

### **Create a Student**

**Endpoint:** `POST /api/students`

**Headers:**

```json
{
  "Authorization": "Bearer JWT_TOKEN"
}
```

**Request Body:**

```json
{
  "classroom": "abc123",
  "name": "Jane Doe",
  "age": 11
}
```

**Response:**

```json
{
  "_id": "stu456",
  "classroom": "abc123",
  "name": "Jane Doe",
  "age": 11
}
```

---

## **Validation Rules**

- **School Name & Address:** Required, String
- **Classroom Name & Capacity:** Required, String & Number
- **Student Name & Age:** Required, String & Number

---

## **Testing**

### **Run Tests**

```sh
npm test
```

### **Sample Test Case**

```javascript
describe("School Management API", () => {
  it("should return a list of schools", async () => {
    const res = await request(app)
      .get("/api/schools")
      .set("Authorization", `Bearer ${authToken}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBeTruthy();
  }, 15000);
});
```

---

## **Environment Variables**

Create a `.env` file with the following variables:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/school_db
JWT_SECRET=your_super_secret_key
REDIS_URL=redis://127.0.0.1:6379
```

---

## **Deployment Instructions**

1. **Install Dependencies**
   ```sh
   npm install
   ```
2. **Start the Server**
   ```sh
   npm start
   ```
3. **Run Tests**
   ```sh
   npm test
   ```

---

## **Author**

Developed by **debo24 : https://github.com/debo24** 🚀
