import express from "express";
import { config } from "dotenv";
import cookieParser from "cookie-parser";
import { dbConnection } from "./config/dbConnection.js";
import router from "./routes/authRoutes.js";

// Load env first
config();

const app = express();

app.use(express.json());
app.use(cookieParser());

dbConnection();
app.use("/api", router);
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
