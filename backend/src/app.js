import express from "express";
import { notFound, errorHandler } from "./middlewares/error.middleware.js";
import cors from "cors";
import plantRouter from "./routes/plant.route.js";
import movieRouter from "./routes/movie.route.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
    methods: ["POST", "GET", "PATCH", "DELETE", "PUT", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

app.get("/health", (req, res) => {
  res.json({ ok: true });
});

app.use("/api/v1/plants", plantRouter);
app.use("/api/v1/movies", movieRouter);

app.use(notFound);
app.use(errorHandler);

export default app;
