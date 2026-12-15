import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/app/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Business Management API is running successfully!"
    });
});

export default app;
