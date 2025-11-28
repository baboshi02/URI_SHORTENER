import express from "express";
import { createServer } from "http";

const app = express();
app.get("/", (req, res) =>
  res.status(200).json({ message: "Bitches and Tricks" }),
);
app.get("/hello", (req, res) => res.status(200).json({ message: "Hello" }));
const server = createServer(app);
server.listen(3000, () => console.log("Hello everyone"));
