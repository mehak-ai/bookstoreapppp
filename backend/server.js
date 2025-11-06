const express = require("express");
const { errorHandler } = require("./middlewares/errorMiddleware");
require("colors");
const dotenv = require("dotenv");
const cors = require("cors");
const productRoutes = require("./routes/productsRoute");
const connectDb = require("./config/config");
const userRoutes = require("./routes/UsersRoute");
const orderRoutes = require("./routes/orderRoute");

dotenv.config();
connectDb();

const app = express();

// Remove or limit logging
app.use((req, res, next) => {
  console.log("Request Method:", req.method);
  console.log("Request URL:", req.url);
  next();
});

// Adjust CORS configuration
app.use(
  cors({
    origin: "*", // Allow requests from any origin
    credentials: true,
  })
);

// Increase limit for JSON parsing middleware
app.use(express.json({ limit: "50mb" }));
app.use(express.urlencoded({ limit: "50mb", extended: true }));

app.get("/", (req, res) => {
  res.send("<h1>Welcome to Node Server</h1>");
});

// API routes
app.use("/api", productRoutes);
app.use("/api/users", userRoutes);
app.use("/api/orders", orderRoutes);
app.get("/api/config/paypal", (req, res) => {
  res.send(process.env.PAYPAL_CLIENTID);
});

// Add the new /api/books endpoint
app.get("/api/books", (req, res) => {
  const { q } = req.query;
  const query = `SELECT * FROM books WHERE title LIKE '%${q}%' OR author LIKE '%${q}%'`;
  db.query(query, (err, results) => {
    if (err) {
      res.status(500).json({ error: 'Internal Server Error' });
    } else {
      res.json(results);
    }
  });
});

app.use(errorHandler);

// Define the port
const PORT = process.env.PORT || 8080;

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`.inverse);
});