const express = require("express");
const profileRoutes = require("./routes/profileRoutes");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(express.json());

app.use((req, res, next) => {
  console.log(`${req.method} ${req.originalUrl}`);
  next();
});

app.use("/api/profiles", profileRoutes);

app.use((req, res, next) => {
  next({
    status: 404,
    message: `Route not found: ${req.originalUrl}`,
  });
});

app.use(errorHandler);

module.exports = app;