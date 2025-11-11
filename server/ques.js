import dotenv from 'dotenv';
import express from 'express'
import cors from 'cors'
import connectDB from './config/db.js'
import engineqRoutes from './routes/engineq.js';
import seed from './utils/seed.js';


const app = express();
app.use(cors());
app.use(express.json());
dotenv.config()
// DB
connectDB();
seed(); // comment out after first run

// Routes
app.use('/engineq', engineqRoutes);

// Boot
const PORT = process.env.PORT || 3500;
app.listen(PORT, () => console.log(`API listening on :${PORT}`));