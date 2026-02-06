//server.js 
import express from 'express'
import cors from 'cors';
import 'dotenv/config'
import { connectDB } from './config/db.js' 
// FIXED: Removed duplicate import - only need one
import userRouter from './routes/userRoute.js';
import taskRouter from './routes/taskRoute.js';

const app = express();
const port = process.env.PORT || 4000;

//* middleware
app.use(express.json());
app.use(cors());
app.use(express.urlencoded({extended: true}));

//* DB CONNECT
connectDB();

//* Routes 
app.use("/api/user", userRouter);
app.use("/api/tasks",taskRouter);
app.get('/', (req, res) => {
    res.send("API Working!")
})

app.listen(port, () => {
    console.log(`Server started on port http://localhost:${port}`);
})