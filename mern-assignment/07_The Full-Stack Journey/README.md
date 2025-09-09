# Assignment 7 – The Full-Stack Journey (MERN)

## Problem
A user fills out a registration form on the React frontend (name, email, password) and clicks **Submit**. Describe the entire journey of this data until the user sees **"Registration Successful!"**.

---

## Step-by-Step Journey

### 1. React (Frontend)
- The user enters **name, email, password** in a form.
- On clicking **Submit**, React collects the form data into a `state` object.
- React uses `fetch` or `axios` to send this data via an **HTTP POST request** to the backend API endpoint:


---

### 2. Express/Node.js (Backend API)
- Express receives the request at `/api/register`.
- Middleware parses the request body (`express.json()`).
- The backend validates the input (e.g., check if email is already registered, ensure password length).
- If valid, the data is prepared to be saved in MongoDB.

---

### 3. MongoDB (Database)
- Using **Mongoose**, the backend defines a `User` schema:
```js
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String
});
