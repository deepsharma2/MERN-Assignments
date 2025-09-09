# Assignment 8 – The Creative API Endpoint (Express)

## Problem
We already have a standard REST API for a blog:
- `GET /posts`
- `GET /posts/:id`
- `POST /posts`
- etc.

Now we want to design a **new creative API endpoint** that provides extra functionality beyond simple CRUD.

---

## Proposed Endpoint: `GET /posts/trending`

### What It Does
- Returns the **top 5 trending blog posts** based on:
  - Number of likes, and
  - Number of comments in the last 7 days.
- Useful for showing users **what’s popular right now**.

### URL Structure


### Example Response
```json
[
  {
    "id": "64f8d2",
    "title": "Understanding Async/Await",
    "likes": 150,
    "comments": 32,
    "publishedAt": "2025-09-01"
  },
  {
    "id": "64f8d3",
    "title": "The Future of React 19",
    "likes": 120,
    "comments": 25,
    "publishedAt": "2025-09-05"
  }
]


// controllers/postController.js
const Post = require("../models/Post");

// GET /posts/trending
exports.getTrendingPosts = async (req, res) => {
  try {
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const posts = await Post.aggregate([
      {
        $match: { publishedAt: { $gte: sevenDaysAgo } } // only recent posts
      },
      {
        $addFields: {
          score: { $add: ["$likes", "$commentsCount"] } // popularity score
        }
      },
      { $sort: { score: -1 } },
      { $limit: 5 }
    ]);

    res.json(posts);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch trending posts" });
  }
};
