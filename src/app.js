import express from "express";

const app = express(); // created an express app

app.use(express.json());

// routes import

import userRouter from "./routes/user.route.js";

// routes declaration
app.use("/api/v1/users", userRouter);

// example route: http://localhost400/api/v1/users/register

export default app;