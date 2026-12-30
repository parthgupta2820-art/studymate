import express from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import { errorHandler } from "./middleware/errorHandler.js";
import userRoutes from "./routes/user.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import courseRoutes from "./routes/course.routes.js";
import timetableRoutes from "./routes/timetable.routes.js";
import progressRoutes from "./routes/progress.routes.js";
import taskRoutes from "./routes/task.routes.js";

const app = express();

app.use(cors({ origin: process.env.CLIENT_URL }));
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/auth", authRoutes);

app.use("/api/users", userRoutes);

app.use("/api/admin", adminRoutes);

app.use("/api/courses", courseRoutes);

app.use("/api/timetable", timetableRoutes);

app.use("/api", progressRoutes);

app.use("/api/tasks", taskRoutes);

app.use(errorHandler); // use at last to handle errors

export default app;