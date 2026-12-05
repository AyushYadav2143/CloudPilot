import express from "express";
import taskRoutes from "./routes/taskRoutes.js";

const app = express();

app.use(express.json());

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        application: "TaskFlow API"
    });
});

app.get("/api/v1/version", (req, res) => {
    res.json({
        application: "TaskFlow API",
        version: "1.0.0"
    });
});

app.use("/api/v1/tasks", taskRoutes);

app.use((req, res) => {
    res.status(404).json({ error: "Route not found" });
});

export default app;