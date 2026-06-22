import mongoose from "mongoose";
import { DB_URL } from "../common";

export function connectDB() {
  mongoose
    .connect(DB_URL)
    .then(() => console.log("DB connected successfuly"))
    .catch((err) => console.log("fail  to connect to DB"));
}
