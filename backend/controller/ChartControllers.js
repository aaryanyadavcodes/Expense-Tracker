import express from 'express'
import { maximum_income_query, total_expense_query, total_income_query,maximum_expense_query,total_category_income_query,total_category_expense_query } from '../Queries/user.queries.js'
import ApiError from '../utils/Apierror.js'

const total_income = async(req,res) =>{

    // algorithm/steps to find total income;

    // verify karo ki user login to hai na.
    // ab user_id lao req.user se.
    // ab db call karo.
    // response show karo.

    try {

        const user_id = req.user;
        // console.log("user id ",user_id)
        if(!user_id){
            throw new ApiError(404,"Unauthorized User");
        }

        // ab database call kar do;
        const TotalIncome = await total_income_query(user_id);
        // console.log(TotalIncome)

        return res.status(200).json({
            message:"Total Income feteched Successfully",
            success:true,
            data : TotalIncome
        })
    } catch (error) {
        throw new ApiError(500,error);
    }
}

const total_expense = async(req,res) =>{

    // algorithm/steps to find total income;

    // verify karo ki user login to hai na.
    // ab user_id lao req.user se.
    // ab db call karo.
    // response show karo.

    try {

        const user_id = req.user;
        if(!user_id){
            throw new ApiError(404,"Unauthorized User");
        }

        // ab database call kar do;
        const TotalExpense = await total_expense_query(user_id);

        return res.status(200).json({
            message:"Total Expense feteched Successfully",
            success:true,
            data : TotalExpense
        })
    } catch (error) {
        throw new ApiError(500,error);
    }

}

const maximum_expense = async(req,res) =>{

    // algorithm/steps to find total income;

    // verify karo ki user login to hai na.
    // ab user_id lao req.user se.
    // ab db call karo.
    // response show karo.

    try {

        const user_id = req.user;
        if(!user_id){
            throw new ApiError(404,"Unauthorized User");
        }

        // ab database call kar do;
        const MaximumExpense = await maximum_expense_query(user_id);

        return res.status(200).json({
            message:"Total Expense feteched Successfully",
            success:true,
            data : MaximumExpense
        })
    } catch (error) {
        throw new ApiError(500,error);
    }

}

const maximum_income = async(req,res) =>{

    try {

        const user_id = req.user;
        if(!user_id){
            throw new ApiError(404,"Unauthorized User");
        }

        // ab database call kar do;
        const MaximumIncome = await maximum_income_query(user_id);

        return res.status(200).json({
            message:"Total Income feteched Successfully",
            success:true,
            data : MaximumIncome
        })
    } catch (error) {
        throw new ApiError(500,error);
    }

}

const total_income_category_data = async(req,res) =>{

    // sabse pehle check karo ki user valid to hai na;
    // ab user_id lo req.user se;
    // ab db call karo;
    // response show karo;

     try {

        const user_id = req.user;
        if(!user_id){
            throw new ApiError(404,"Unauthorized User");
        }

        // ab database call kar do;
        const total_cate_income = await total_category_income_query(user_id);
        console.log(total_cate_income)

        return res.status(200).json({
            message:"Total Category Income feteched Successfully",
            success:true,
            data : total_cate_income
        })
    } catch (error) {
        throw new ApiError(500,error);
    }
}

const total_expense_category_data = async(req,res) =>{

    // sabse pehle check karo ki user valid to hai na;
    // ab user_id lo req.user se;
    // ab db call karo;
    // response show karo;

     try {

        const user_id = req.user;
        if(!user_id){
            throw new ApiError(404,"Unauthorized User");
        }

        // ab database call kar do;
        const total_cate_expense = await total_category_expense_query(user_id);

        return res.status(200).json({
            message:"Total Category Expense feteched Successfully",
            success:true,
            data : total_cate_expense
        })
    } catch (error) {
        throw new ApiError(500,error);
    }

}

export { total_income , total_expense , maximum_expense ,maximum_income, total_income_category_data , total_expense_category_data };