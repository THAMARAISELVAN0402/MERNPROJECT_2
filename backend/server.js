import express from "express";
import cors from "cors";
import ConnectDB from "./config/db.js";
import adminRoutes from './routes/adminRouter.js';
const app = express();
const PORT = process.env.PORT || 5000;

ConnectDB();

app.use(express.json());

app.use(
  cors({
    origin: "*",
  })
);
app.use('/admin',adminRoutes);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});