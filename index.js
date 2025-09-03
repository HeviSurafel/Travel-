const express = require("express");
const app = express();
const dotenv = require("dotenv").config();
const cors = require("cors");
const bodyParser = require("body-parser");
const cookieParser = require("cookie-parser");
const path = require("path");
const Database = require("./config/db.config");
const multer = require("multer"); // For uploads

// Connect to DB first
Database().catch((err) => {
  console.error('Database connection error:', err);
});

// === Security Middlewares ===

// Set secure HTTP headers
// app.use(helmet());


// // Prevent NoSQL injection (e.g. using $gt, $ne)
// app.use(mongoSanitize());

// // Prevent HTTP Parameter Pollution
// app.use(hpp());

// Rate Limiting – Prevent brute-force or DDOS
// const limiter = rateLimit({
//   windowMs: 15 * 60 * 1000, // 15 minutes
//   max: 100, // limit each IP to 100 requests per windowMs
//   message: "Too many requests from this IP, please try again after 15 minutes",
// });
// app.use('/api', limiter);

// Body parsers
app.use(cookieParser());
app.use(express.json({ limit: '10Mb' })); // limit body size
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

// CORS – Adjust as per your frontend domain
app.use(cors({
  //origin: "https://arbaminchstadium.makadamy.com",
 origin: "http://localhost:5173",
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true
}));

// Static file serving
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// === Routes ===
const AuthRoute = require('./Routes/Auth.route');
const BlogRoute = require('./Routes/Blog.route');
const OrderRoute = require('./Routes/Order.routes');
const FavouriteRoute = require('./Routes/Favourite.routes');
const PackageRoute = require('./Routes/Package.routes');
const ReviewRoute = require('./Routes/Review.routes');
app.use('/api/auth', AuthRoute);
app.use('/api/blog', BlogRoute);
app.use('/api/order', OrderRoute);
app.use('/api/favourite', FavouriteRoute);
app.use('/api/package', PackageRoute);
app.use('/api/review', ReviewRoute);
// === Frontend Serving ===
const staticPath = path.join(__dirname, './index.html');
app.use(express.static(staticPath));

// Wildcard route – serve index.html for unknown routes
app.get(/^\/(?!api\/).*/, (req, res) => {
  res.sendFile(path.join(staticPath, 'index.html'));
});

// === Error Handler ===
app.use((err, req, res, next) => {
  console.error('Error:', err.stack);
  res.status(500).json({ error: 'Internal Server Error' });
});

// === Start Server ===
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server started on port ${PORT}`);
});
