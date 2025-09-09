# Assignment 6 – The Leaderboard Query (MongoDB)

## Problem
Using the schemas designed in Assignment 5 (`User` and `Post`), we want to return the **top 5 most popular posts** based on the number of likes.

Each post document has a `likes` array containing user ObjectIds.

---

## Aggregation Pipeline

```javascript
db.posts.aggregate([
  {
    // Project only needed fields + calculate likeCount
    $project: {
      content: 1,
      likeCount: { $size: "$likes" }
    }
  },
  {
    // Sort descending by likeCount
    $sort: { likeCount: -1 }
  },
  {
    // Pick top 5
    $limit: 5
  }
]);
