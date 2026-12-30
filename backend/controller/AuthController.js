import express from 'express'
import ApiError from '../utils/Apierror.js';
import { createUser , checkEmail, RefreshStore } from '../Queries/user.queries.js';
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'

const generateAccessToken = async(user_id) =>{
    // user ki id lo;
    // then jwt.sign se token generate karo usme user_id , secret_key and expiry_time se generate karo;
   try {
     return jwt.sign({
        user_id:user_id
     },
     process.env.ACCESS_TOKEN_SECRET,
     {
        expiresIn: process.env.ACCESS_TOKEN_EXPIRY_TIME
     }
    );
   } catch (error) {
    throw error
   }
}

const generateRefreshToken = async(user_id) =>{
    try {
     return jwt.sign({
        user_id:user_id
     },
     process.env.REFRESH_TOKEN_SECRET,
     {
        expiresIn: process.env.REFRESH_TOKEN_EXPIRY_TIME
     }
    );
   } catch (error) {
    throw error
   }
}

const register = async(req,res) =>{

    // steps for register an user in our system and store its data in our database;
    /**
    1. take name,email,password from req.body;
    2. if anything is empty return an error;
    // check kar lo kahi email pehle se to exists nahi karti;
    3. then hash password of user before saving in database;
    4. then call a query for storing data in database;
    5. if error comes return an error;
    6. then redirect user to the login page for genrating tokens for that user;
    7. then return an success message that user created successfully; 
    */

   try {
     const {name , email , password } = req.body;
    //  console.log(name,email,password)
 
     if(!name){
         throw new ApiError(400,"Entre name please")
     }
     if(!email){
         throw new ApiError(400,"Entre Email please")
     }
     if(!password){
         throw new ApiError(400,"Entre Password please")
     }

     // check email exists or not;
     const checking_email = await checkEmail(email)
     if(checking_email){
        throw new ApiError("400","User already exists")
     }
 
     // now hash password of a user;
     const hashed_password = await bcrypt.hash(password,10);
    //  console.log("hashed password",hashed_password);
 
     // ab create user ko call kar do
     const user = await createUser(name,email,hashed_password);
 
     if(!user){
         throw new ApiError(500,"Server side error")
     }

     // ab yaha se login page pe redirect kar do for generating token like refresh and access tokens;

     return res.status(200).json({
        message:"User created successfully",
        data:user,
        success:true
     })

   } catch (error) {
    throw error
   }
}

const login = async(req,res) =>{
    // steps to login a user in our web-page;
    // take data from req.body like email,password
    // check anything is empty or not;
    // if email is not exist in db then return error or navigate to register page;
    // then compare password with bcrypt compare method;
    // if password not matched return an error that entre correct password;
    // then return an response with 200 http code that user has registered;
    // else return an error in catch block;

try {
        const { email,password } = req.body;
    
        if(!email){
            throw new ApiError(404,"Please Entre Email")
        }
        if(!password){
            throw new ApiError(404,"Please Entre Password")
        }
    
        const checking_email = await checkEmail(email);
        if(!checking_email){
            throw new ApiError(404,"Please register first")
        }
        // console.log(checking_email)
    
        const password_compare = await bcrypt.compare(password,checking_email.password)
        if(!password_compare){
            throw new ApiError(404,"Please enter correct Password")
        }

        // token generate karo;
        const AccessToken = await generateAccessToken(checking_email.id);
        const RefreshToken = await generateRefreshToken(checking_email.id);
      
        // ab ek db call karo and refresh token ko db me save karo;
        const Refresh_token_store = await RefreshStore(RefreshToken,checking_email.id)
        // console.log(Refresh_token_store)

        // ab response ke sath cookies me access and refresh token bhej do;
        const options = {
            httpOnly: true,
            secure: false,
            sameSite: "lax"
        }
    
        return res.
        cookie("AccessToken",AccessToken,options).
        cookie("RefreshToken",RefreshToken,options).
        status(200).json({
            message:"User login successfully",
            data:[checking_email.id , checking_email.name, checking_email.email],
            success:true
        })
} catch (error) {
    throw error 
    }
}

const logout = async(req,res) =>{
    // ab here we will logout user from our webpage;
    // ab yaha pe pehle verify karna padega ki user login haina , means we are logout valid user or not;
    // so here middleware will verify user identity with tokens;
    // take access token from cookie of user and verify with our secret;
    // then match refresh token of user from cookie and our database;
    // then store an object in request body with id of that user to verify that user;
    
    // here first user will verify that we will execute code further;
    // if user if valid then request body me hamne uski id store ki hai waha se uski id le lo and then database se
    // uska refresh token empty kar do;
    // and then cookie se uski access and refresh token dono clear kar do;
    try {
        const user_id = req.user;

        if(!user_id){
            throw new ApiError(404,"User is unauthorized")
        }

        const token_after_query = await RefreshStore("",user_id);
        
        const options = {
            httpOnly:true,
            secure:false
        }
    
        res
        .clearCookie("AccessToken",options)
        .clearCookie("RefreshToken",options)
        .status(200).json({
            success:true,
            message:"User Logout Successfully"
        })
    } catch (error) {
        throw error
    }

}

export { register,login,logout }