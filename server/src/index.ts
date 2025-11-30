import express from "express";
import { createServer } from "http";
import mongoose from "mongoose";
import dotenv from "dotenv";
import { getUrl, setUrl, urlExists } from "./services/converter";
import bcrypt from "bcrypt";
import cors from "cors";
dotenv.config();
const MONGO_URL = process.env.DATABASE_URL;

mongoose
  .connect(MONGO_URL!)
  .then(() => console.log("Database connected successfully !!!"))
  .catch(() =>
    console.log("There seemes to be an error connecting to database"),
  );
const app = express();
app.use(express.json());
app.use(cors());
const PORT = 3000;

app.get("/:url", async (req, res) => {
  try {
    const url = req.params.url;
    if (!(await urlExists(url)))
      return res.status(400).json({ message: "Sorry url doesn't exist" });
    const response = await getUrl({ shortenedURL: url });
    return res
      .status(200)
      .json({ url: `https://www.${response!.originalURL}` });
  } catch (error) {
    res.status(400).json({ message: "There seems to be an error" });
    console.error(error);
  }
});

app.post("/", async (req, res) => {
  try {
    console.log(req.body);
    const url: string | null = req.body.url;
    if (!url) throw new Error();
    const dot_index = url.indexOf(".");
    const url_body = url.substring(dot_index + 1);
    if (await urlExists(url_body)) {
      const url_found = await getUrl({ originalURL: url_body });
      return res.status(200).json({ url: url_found?.shortenedURL });
    }
    let hashed_url = await bcrypt.hash(url_body, 1);
    hashed_url = hashed_url.slice(-5).replace("/", "a").replace(".", "b");
    await setUrl(url_body, hashed_url);
    return res.status(200).json({ url: hashed_url });
  } catch (e) {
    console.error(e);
    res.status(400).json({ message: "Please make sure you send url in body" });
  }
});
const server = createServer(app);
server.listen(PORT, () => console.log(`Listening on PORT:${PORT}`));
