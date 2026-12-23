import express, { json } from 'express'
import ApiError from '../utils/Apierror.js'
import { create_transaction,get_transaction_data,update_expense_income,delete_income_expense } from '../Queries/user.queries.js';

const create_expense_or_income = async (req,res) =>{

    // algorithm/steps for create expense or income in database;

    // take data from frontend , like title,description,type,category,amount,date,user_id.
    // pehle check kar lo user login to hai na , user_id middleware se le kar.
    // if valid , then create an object with this data.
    // call db .
    // return response from db.

   try {
     const { title,description,type,category,amount } = req.body;
     const user_id = req.user;
     
     if(!user_id){
         throw new ApiError(404,"User not found")
     }
 
     console.log("User with id ",user_id);
 
     // db call kar do;
     const expense_income_dbcall = await create_transaction(title,description,amount,type,category,user_id);
    //  console.log(expense_income_dbcall)

     if(!expense_income_dbcall){
        throw new ApiError(501,"internal server error");
     }

     return res.status(200).json({
        message:"Transaction Created Successfully",
        success:true,
        data : expense_income_dbcall
     })

   } catch (error) {
    throw new ApiError(500,error)
   }
}

const update_expense_or_income = async(req,res) =>{

    // algorithm/steps to update an transaction in database;

    // take that transaction from req.params
    // take data from frontend , like title,description,type,category,amount,date,user_id , which user want to update/edit.
    // pehle check kar lo user login to hai na , user_id middleware se le kar.
    // if valid , then create an object with this data.
    // call db .
    // return response from db.

    try {
        const { title,description,type,category,amount } = req.body;

        // console.log(title,description,type,category,amount )

        const {id} = req.params;
        // console.log(id)
        const user_id = req.user;

        // console.log(id,user_id)
    
        if(!id || !user_id){
            throw new ApiError(404,"data not found")
        }
    
        // ab db call kar do;
        const update_data = await update_expense_income(title,description,amount,category,type,id,user_id);
        // console.log(update_data)
    
        if(!update_data){
            throw new ApiError(500,"Something went wrong")
        }
    
        return res.status(201).json({
            status:true,
            message:"Data Edited Successfully",
            data : update_data
        })
    } catch (error) {
        throw new ApiError(500,error)
    }

}

const get_all_transactions = async(req,res) =>{

    // pehle check kar lo user login to hai na , user_id middleware se le kar.
    // ab db se vo data lo , jisme user_id match ho current user se thik hai.
    // call db .
    // return response from db.

    try {
        const user_id = req.user;
        if(!user_id){
            throw new ApiError(403,'Unauthorized user')
        }
    
        // db call karo jaha user_id match ho vo wale rows/tuples la kar de do;
        const get_data = await get_transaction_data(user_id);
        if(!get_data){
            throw new ApiError(500,"Something went wrong")
        }
    
        return res.status(200).json({
            message:"data fetched successfully",
            status:true,
            data : get_data
        })
    } catch (error) {
        throw new ApiError(500,error)
    }
}

const delete_expense_or_income = async(req,res) =>{

    // pehle check kar lo user login to hai na , user_id middleware se le kar.
    // transaction ki id params se lo.
    // call db .
    // return response from db.

    try {
        const { id } = req.params;
        const user_id = req.user;

        // console.log(id,user_id)
    
        if(!id || !user_id){
            throw new ApiError(404,"data not found")
        }
    
        // db call karo do;
        const delete_transaction = await delete_income_expense(id,user_id);
    
        if(!delete_transaction){
            throw new ApiError(500,"Something went wrong")
        }
        
        return res.status(201).json({
            status:true,
            message:"Data Edited Successfully",
            data : delete_transaction
        })
    } catch (error) {
        throw new ApiError(500,error)
    }

}

export { create_expense_or_income, get_all_transactions, update_expense_or_income,delete_expense_or_income }