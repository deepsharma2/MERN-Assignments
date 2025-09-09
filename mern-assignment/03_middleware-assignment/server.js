const express = require('express');
const app = express();

// ✅ Middleware 1: Attach timestamp
function attachTimestamp(req, res, next) {
  req.requestTime = Date.now();
  next();
}

// ✅ Middleware 2: Request logger (runs after response is sent)
function requestLogger(req, res, next) {
  res.on('finish', () => {
    const totalTime = Date.now() - req.requestTime;
    console.log(`${req.method} ${req.originalUrl} - ${totalTime}ms`);
  });
  next();
}

// Apply middleware globally
app.use(attachTimestamp);
app.use(requestLogger);

// ✅ Route handler
app.get('/api/users', (req, res) => {
  // Simulate processing delay (optional)
  setTimeout(() => {
    res.json({ message: 'User list fetched successfully!' });
  }, 20);
});

// Start server
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
