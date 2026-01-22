import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import registerRoutes from "./routes/register.js";

const app = express();

app.use(cors());
app.use(express.json());

mongoose
  .connect("mongodb://127.0.0.1:27017/multistep")
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.error(err));

app.use("/api/register", registerRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
