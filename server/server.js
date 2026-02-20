import express from "express";
import fetch from "node-fetch";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config();

const app = express();
app.use(cors());

app.get("/api/image", async (req, res) => {
  try {
    const word = req.query.word;

    const response = await fetch(
      `https://api.unsplash.com/search/photos?query=${word}&client_id=${process.env.UNSPLASH_KEY}&orientation=landscape`
    );

    const data = await response.json();
    res.json(data);
  } catch (error) {
    res.status(500).json({ error: "Something went wrong" });
  }
});

app.listen(5000, () => {
  console.log("✅ Server running on http://localhost:5000");
});