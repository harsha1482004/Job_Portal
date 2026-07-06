const express = require("express");
const app = express();


app.use(express.json());

const dotenv = require("dotenv");
const logger = require("./middleware/logger");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const jobRoutes = require("./routes/jobRoutes");
const applicationRoutes = require("./routes/applicationRoutes");
const adminRoutes = require("./routes/adminRoutes");
const interviewRoutes = require("./routes/interviewRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const errorHandler = require("./middleware/errorMiddleware");
const cors = require("cors");

dotenv.config();
connectDB();

app.use(cors());

app.use(logger);

app.use("/api/users", userRoutes);

app.use("/api/admin", adminRoutes);

app.use("/api/notifications", notificationRoutes);

app.get("/", (req, res) => {
  res.send("API Running");
});

app.use("/api/jobs", jobRoutes);

app.use("/api/applications", applicationRoutes);

app.use(
"/api/interviews",
interviewRoutes
);

const path = require("path");

app.use(
    "/uploads",
    express.static(
        path.join(__dirname, "../uploads")
    )
);

app.use(errorHandler);

app.listen(process.env.PORT, () => {
  console.log("Server running on port " + process.env.PORT);
});


