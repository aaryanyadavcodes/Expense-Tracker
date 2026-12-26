import express from 'express';
import cors from 'cors'
import dotenv from 'dotenv'
import pool from './Config/db.js'
import { router } from './Routes/auth.Route.js';
import cookieParser from 'cookie-parser';
import { expense_income_router } from './Routes/expense_income.Route.js';
import { Chart_Router } from './Routes/chart_data.Route.js';

dotenv.config()

const app = express()
const PORT = process.env.PORT || 4000

// db connection;


// middleware like express , cookie parser , cors and all;
app.use(cookieParser());
app.use(express());
app.use(express.json());

app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}));

// routes for user and transaction
app.use('/api/expense',router)

// router for expense-income
app.use('/api/expense',expense_income_router)

// router for chart data like total income , total expense , remaining income
app.use('/api/expense',Chart_Router)

app.get("/",(req,res) =>{
    res.send("hello jii kaise hoo")
})

app.listen(PORT,()=>{
    console.log(`server is running on port",http://localhost:${PORT}/`)
})