const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

const app = express();


// Middleware
app.use(cors());
app.use(express.json());


// Home route
app.get("/", (req, res) => {
  res.json({
    message: "Unfazed API is running"
  });
});


// Routes
const authRoutes = require("./src/routes/authRoutes");
const therapistAuthRoutes = require("./src/routes/therapistAuthRoutes");
const therapistRoutes = require("./src/routes/therapistRoutes");
const userRoutes = require("./src/routes/userRoutes");
const appointmentRoutes = require("./src/routes/appointmentRoutes");


// Mount routes
app.use("/api/auth", authRoutes);

app.use("/api/therapist",therapistAuthRoutes);

app.use("/api/therapist", therapistRoutes);

app.use("/api/user", userRoutes);

app.use("/api/appointment", appointmentRoutes);



module.exports = app;