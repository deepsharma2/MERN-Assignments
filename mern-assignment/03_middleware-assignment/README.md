# Middleware Chain of Command - Node.js/Express

## Problem
- Create two middleware functions:
  1. **attachTimestamp** → attaches a timestamp to request.
  2. **requestLogger** → runs after the route finishes and logs total request time.

## Solution
- Used Express middleware order.
- `attachTimestamp` sets `req.requestTime = Date.now()`.
- `requestLogger` listens on `res.on("finish")` event to calculate total time and log request details.

## Example Log
