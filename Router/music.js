import express from "express";
import getUrls from "../DB/supabase.js";

const rout = express.Router();

rout.get("/", async (req, res) => {
  const urls = await getUrls();
  res.json({ urls });
});

export default rout;
