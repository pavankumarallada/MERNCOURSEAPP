import express from "express";
import cors from "cors";

import courseRoutes from "./routes/courseRoutes.js";
import authRoutes from "./routes/authRoutes.js";

const app = express();

app.use(cors());

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Backend Running Successfully"
  });
});

app.use("/api/courses", courseRoutes);
app.use("/api/auth",authRoutes);

export default app;