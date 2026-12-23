// isme ham db me data insert karenge and update and delete karenge;
import pool from "../Config/db.js";
import { CREATE_USER , SEARCH_EMAIL , UPDATE_TOKEN, SEARCH_ID ,CREATE_TRANSACTION_EXPENSE_INCOME,GET_TRANSACTIONS_DATA,
UPDATE_TRANSACTIONS_DATA,DELETE_TRANSACTION,TOTAL_EXPENSE,TOTAL_INCOME,MAXI_EXPENSE,MAXI_INCOME,TOTAL_CATEGORY_INCOME,TOTAL_CATEGORY_EXPENSE} from "../Model/UserModel.js";

// create user in database;
export const createUser = async(name,email,password) =>{
    const result = await pool.query(
        CREATE_USER,
        [name,email,password] // ye placeholders ko replace kar dega thik hai;
    );
    return result.rows[0];
}

// search by email user in database;
export const checkEmail = async(email) =>{
    const result = await pool.query(
        SEARCH_EMAIL,
        [email]
    )
    return result.rows[0]
}

// refresh_token ko "" kar do in database;
export const RefreshStore = async(RefreshToken,user_id) =>{
    const result = await pool.query(
        UPDATE_TOKEN,
        [RefreshToken,user_id]
    )
    return result.rows[0].refresh_token_hash
}

export const search_user_by_id = async(user_id) =>{
    const result = await pool.query(
        SEARCH_ID,
        [user_id]
    )
    return result.rows[0].id;
}

export const create_transaction = async(title,description,amount,type,category,user_id) =>{
    const result = await pool.query(
        CREATE_TRANSACTION_EXPENSE_INCOME,
        [title,description,amount,type,category,user_id]
    )
    return result.rows[0];
}

export const get_transaction_data = async(user_id) =>{
    const result = await pool.query(
        GET_TRANSACTIONS_DATA,
        [user_id]
    )
    return result.rows;
}

export const update_expense_income = async(title,description,amount,category,type,id,user_id) =>{
    const result = await pool.query(
        UPDATE_TRANSACTIONS_DATA,
        [title,description,amount,category,type,id,user_id]
    )
    return result.rows;
}

export const delete_income_expense = async(id,user_id) =>{
    const result = await pool.query(
        DELETE_TRANSACTION,
        [id,user_id]
    )
    return result.rows;
}

export const total_income_query = async(user_id) =>{
    const result = await pool.query(
        TOTAL_INCOME,
        [user_id]
    )
    return result.rows;
}

export const total_expense_query = async(user_id) =>{
    const result = await pool.query(
        TOTAL_EXPENSE,
        [user_id]
    )
    return result.rows;
}

export const maximum_income_query = async(user_id) =>{
    const result = await pool.query(
        MAXI_INCOME,
        [user_id]
    )
    return result.rows;
}

export const maximum_expense_query = async(user_id) =>{
    const result = await pool.query(
        MAXI_EXPENSE,
        [user_id]
    )
    return result.rows;
}

export const total_category_income_query = async(user_id) =>{
    const result = await pool.query(
        TOTAL_CATEGORY_INCOME,
        [user_id]
    )
    return result.rows;
}

export const total_category_expense_query = async(user_id) =>{
    const result = await pool.query(
        TOTAL_CATEGORY_EXPENSE,
        [user_id]
    )
    return result.rows;
}