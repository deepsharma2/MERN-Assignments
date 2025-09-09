# Assignment 5 – Social Media Schema Design (MongoDB/Mongoose)

## Problem
We need to design schemas for a simple social media platform:
- A `User` can create many `Posts`.
- A `Post` can be liked by many `Users`.

Focus: how to store the "likes".

---

## Chosen Approach
We will **reference user IDs in the Post schema** using an array of `ObjectId`s.

### Justification
✅ **Pro (Scalability):**  
Using references keeps Post documents small. If a Post gets thousands of likes, the Post doc won't get too heavy because MongoDB handles references efficiently.  

⚠️ **Con (Extra Query):**  
To fetch details of all users who liked a Post, we need to use `.populate()` which adds an extra DB query.

---

## Schemas

### User Schema
```javascript
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email:    { type: String, required: true, unique: true },
  password: { type: String, required: true },

  // A user can create many posts
  posts: [{ type: mongoose.Schema.Types.ObjectId, ref: "Post" }]
});

module.exports = mongoose.model("User", userSchema);
```

---

### Post Schema
```javascript
const mongoose = require("mongoose");

const postSchema = new mongoose.Schema({
  content:   { type: String, required: true },
  author:    { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

  // Many-to-many: Users liking this Post
  likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],

  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Post", postSchema);
```

---

## Example Usage
```javascript
const User = require("./models/User");
const Post = require("./models/Post");

async function demo() {
  // Create user
  const user = await User.create({ username: "deepak", email: "d@test.com", password: "123" });

  // Create post
  const post = await Post.create({ content: "Hello world!", author: user._id });

  // Add post reference to user
  user.posts.push(post._id);
  await user.save();

  // User likes the post
  post.likes.push(user._id);
  await post.save();

  // Fetch post with author + likes populated
  const fullPost = await Post.findById(post._id).populate("author likes");
  console.log(fullPost);
}
```

---

## Alternative Approach
👉 Embedding user objects inside the Post document (instead of references).  

**Pros:** Faster reads since all data is in one document.  
**Cons:** Not scalable – if many likes, Post doc grows very large, hitting MongoDB 16MB document limit.  

Hence, references are better for this case.
