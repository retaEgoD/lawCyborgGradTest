import express from "express";
import cors from "cors";
import multer from "multer";

const port = 4000;

const upload = multer({dest: "uploads/"});
const app = express();
app.use(cors());
app.use(express.json());



app.listen(4000, () => {
  console.log("Backend running on http://localhost:4000");
})