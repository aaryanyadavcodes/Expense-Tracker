import express from 'express'
import errorHandler from '../Middleware/ErrorHandler.js'
import { login, register,logout } from '../controller/AuthController.js';
import { verify } from '../Middleware/verifyUser.js';

const router = express.Router();

// register route for user
router.post('/register',register)
router.post('/login',login)
router.post('/logout',verify,logout)

// login route for user

// logout route for user


// middleware register for error-handling;
router.use(errorHandler)

export { router }