import express from "express";
import cors from "cors";
import apiRouter from "./routes/index.mjs";
import errorHandler from "./middleware/errorHandler.mjs";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api", apiRouter);
app.use(errorHandler);

export default app;
