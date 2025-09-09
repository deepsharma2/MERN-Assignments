# Assignment 4 – Async Loop Puzzle

## Problem
Fetch details for an array of user IDs. Current code is slow & sequential.

```javascript
async function getUserDetails(userIds) {
  let users = [];
  for (var i = 0; i < userIds.length; i++) {
    users.push(await db.findById(userIds[i]));
  }
  return users;
}
