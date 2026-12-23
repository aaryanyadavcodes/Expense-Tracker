import express from 'express'
import ApiError from '../utils/Apierror.js'
import { verify } from '../Middleware/verifyUser.js';
import errorHandler from '../Middleware/ErrorHandler.js';
import { maximum_income, total_expense, total_income, total_income_category_data, total_expense_category_data, maximum_expense } from '../controller/ChartControllers.js';

const Chart_Router = express.Router();

Chart_Router.get('/total_income',verify,total_income)
Chart_Router.get('/total_expense',verify,total_expense)
Chart_Router.get('/maximum_income',verify,maximum_income)
Chart_Router.get('/maximum_expense',verify,maximum_expense)
Chart_Router.get('/total_category_income',verify,total_income_category_data)
Chart_Router.get('/total_category_expense',verify,total_expense_category_data)

Chart_Router.use(errorHandler)

export { Chart_Router }