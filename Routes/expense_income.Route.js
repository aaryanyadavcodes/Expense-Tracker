import express from 'express'
import errorHandler from '../Middleware/ErrorHandler.js';
import { create_expense_or_income, get_all_transactions, update_expense_or_income,delete_expense_or_income } from '../controller/Expense_Income_Controller.js';
import { verify } from '../Middleware/verifyUser.js';

const expense_income_router = express.Router();

// route for create expense and income in database;
expense_income_router.post('/create_transaction',verify,create_expense_or_income)
expense_income_router.get('/get_data',verify,get_all_transactions)
expense_income_router.put('/update_transaction/:id',verify,update_expense_or_income)
expense_income_router.delete('/delete_transaction/:id',verify,delete_expense_or_income)

expense_income_router.use(errorHandler)

export { expense_income_router }