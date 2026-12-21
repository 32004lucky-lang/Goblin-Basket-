import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import http from "http";
import { initSocket } from "./socket.js";
import internalRoute from "./routes/internal.js";

dotenv.config();

const app = express();
app.disable("x-powered-by");

app.use(cors());
app.use(express.json());

// Health check — required by Render
app.get("/", (_req, res) => res.status(200).json({ status: "ok", service: "realtime" }));

app.use("/api/v1/internal", internalRoute);

const server = http.createServer(app);

initSocket(server);

server.listen(process.env.PORT, () => {
  console.log(`Realtime service is running port ${process.env.PORT}`);
});
