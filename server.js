import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import db from "./src/config/database.js";
import userRouter from "./src/routes/userRoute.js";
import messageRouter from "./src/routes/messageRoute.js";
dotenv.config();

const app = express();
const port = process.env.PORT || 5005;    

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

await db.connect();   
//routes
app.use("/api/users", userRouter);
app.use("/api/messages", messageRouter);


app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});