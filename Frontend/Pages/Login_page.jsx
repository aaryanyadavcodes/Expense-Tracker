import React from 'react'
import { useState } from 'react';
import axios from 'axios';
import {Link} from 'react-router-dom'
import toast, { Toaster } from 'react-hot-toast';

const Login_page = () => {

       const [inputemail,Setinputemail] = useState('');
       const [inputpassword,Setinputpassword] = useState('');
       
       const registerData = async() =>{

        try {

           const response = await axios.post('http://localhost:4000/api/expense/login',{
            email:inputemail,
            password:inputpassword
           },{
              withCredentials: true
           })

           if(response){
            toast.success("Login Successfully..",{
                duration:2000
            })
            console.log(response.data)
           }

        } catch (error) {
           toast.error(error?.response?.data?.message,{
            duration:2000
           })
            console.log("Error in Register ",error?.response?.data?.message)
        }
       }

       const store_values = (e) =>{
        e.preventDefault();
        
        // ab yaha pe axios se register api call kar do and data store kar lo db me.
        registerData();
        console.log("Data Stored Successfully in Db");

        Setinputemail('');
        Setinputpassword('');
       }

       const StoreInputEmail = (e)=>{
        Setinputemail(e.target.value)
       }

       const StoreInputPassword = (e)=>{
       Setinputpassword(e.target.value)
       }

  return (
   <>
   <div className='flex flex-col items-center justify-center min-h-screen bg-gray-300' >

    <div className='border border-green-700 rounded-2xl bg-green-50 overflow-hidden' >

        <img src="income_expense_logo.png" alt="Income_Expense_Logo" 
     className='w-full h-50 object-cover m-0'/>

     <div className='p-3' >
        <form className='flex flex-col gap-2 pt-1' onSubmit = {store_values} >
        <h1 className='text-center text-xl font-semibold' >Login Your Account</h1>

        <label className='text-lg font-semibold' >Enter Email :</label>
        <input type="email" placeholder='Ex:- abc@gmail.com' className='border border-1 p-1 text-xl' value = {inputemail} onChange={StoreInputEmail} />

        <label className='text-lg font-semibold' >Enter Password : </label>
        <input type="password" placeholder='Ex:- 123' className='border border-1 p-1 text-xl' value={inputpassword} onChange={StoreInputPassword} />

        <button className='bg-green-500 rounded-2xl text-xl p-1 hover:cursor-pointer hover:bg-green-700' >Login</button>
        
        <p className='border border-1' ></p>
        <p className='text-lg text-center' >Dont't have an Account? <Link to='/register' className='hover:cursor-pointer text-blue-600 hover:text-green-800' >Register</Link> </p>

     </form>
     </div>

    </div>
   </div>
   </>
  )
}

export default Login_page
