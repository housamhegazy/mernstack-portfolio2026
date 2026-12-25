const express = require("express");
const bodyParser = require("body-parser"); // لاستخدامها لقراءة JSON من الطلبات
const cors = require("cors"); // للسماح لـ frontend بالاتصال بـ backend
const cookieParser = require("cookie-parser");
require("dotenv").config();
const mongoose = require("mongoose");
const app = express();
const port = process.env.PORT || 3000;

const userRoute = require("./routes/userRoute")

// ********************** Middleware **********************

app.use(express.json()); // عشان السيرفر يفهم الـ JSON اللي جاي من الفرونت
app.use(cookieParser()); // ضروري لقراءة التوكن من الكوكيز
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
  }),
); // تفعيل CORS للسماح لـ frontend (الذي يعمل على منفذ مختلف) بالاتصال بـ backend
app.get("/", (req, res) => {
  res.send("Hello World!");
});


app.get("/fix-github-links-2026", async (req, res) => {
  try {
    const User = require("./models/UserModel");
    const links = {
      "Event Ticketing Management Platform": "https://github.com/housamhegazy/event-ticketing-management-platform2",
      "Social Media App": "https://github.com/housamhegazy/socialMedia-socket.oi",
      "Customer Dashboard": "https://github.com/housamhegazy/fullstack--react-nodejs-project-lvl4",
      "Ecommerce Store": "https://github.com/housamhegazy/lvl5-cart-project",
    };
    const user = await User.findOne();
    user.projects.forEach(pr => { if (links[pr.title]) pr.githubLink = links[pr.title]; });
    await user.save();
    res.json(user.projects.map(pr => ({ title: pr.title, githubLink: pr.githubLink })));
  } catch (e) { res.status(500).json({ error: e.message }); }
});

app.use("/api/user",userRoute)
const mongoURI = process.env.MONGODB_URI;

// Start listening immediately so Render sees an open port even if
// MongoDB is slow or temporarily unavailable; connect in parallel.
app.listen(port, () => {
  console.log(`🚀 Server is running on port ${port}`);
});

if (!mongoURI) {
  console.error("❌ MONGODB_URI is not set; database routes will fail until it is configured.");
} else {
  mongoose
    .connect(mongoURI, { serverSelectionTimeoutMS: 10000 })
    .then(() => {
      console.log("✅ Connected to MongoDB!");
    })
    .catch((err) => {
      console.error("❌ Could not connect to MongoDB...", err);
    });
}
