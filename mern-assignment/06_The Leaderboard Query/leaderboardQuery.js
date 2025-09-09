// Assignment 6 – Leaderboard Query (MongoDB)

// Aggregation pipeline to get top 5 posts by number of likes
db.posts.aggregate([
  {
    $project: {
      content: 1,
      likeCount: { $size: "$likes" }
    }
  },
  {
    $sort: { likeCount: -1 }
  },
  {
    $limit: 5
  }
]);
