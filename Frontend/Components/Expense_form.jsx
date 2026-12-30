import React from 'react'
import { useState } from 'react'
import axios from 'axios';
import toast, { Toaster } from 'react-hot-toast';

const Expense_form = ({ onClose }) => {

    const [title,setTitle] = useState('');
    const [des,setDes] = useState('');
    const [amount,setAmount] = useState('');
    const [category,setCategory] = useState('');
    const [date,setDate] = useState('');

    const create_trans = async()=>{
        try {
            
            const response = await axios.post('http://localhost:4000/api/expense/create_transaction',{
                title:title,
                description:des,
                amount:amount,
                type:"expense",
                category:category
            },{
              withCredentials: true
           })

           if(response){
            toast.success("Expense Added Successfully",{
                duration:2000
           } )
           }

        } catch (error) {
           toast.error(error?.response?.data?.message,{
            duration:2000
           })
        }
    }

    const store_values = (e)=>{
        e.preventDefault();

        create_trans();
        onClose();
        
        setTitle('')
        setDes('')
        setAmount('')
        setCategory('')
        setDate('')
    }
    const storeInput = (e)=>{
        setTitle(e.target.value)
    }
    const storeDes = (e)=>{
        setDes(e.target.value)
    }
    const storeAmount = (e)=>{
        setAmount(e.target.value)
    }
    const storeDate = (e)=>{
        setDate(e.target.value)
    }
    const storeCategory = (e)=>{
        setCategory(e.target.value)
    }

  return (
    <>
    
   <div className="w-full max-w-sm mx-auto p-2">
    <form
        className="flex flex-col border border-gray-200 rounded-xl p-3 gap-2 shadow-sm bg-white"
        onSubmit={store_values}
    >
            <h1 className='text-xl text-center font-semibold' >Add Expense</h1>

            <label className='text-xl font-medium' >Entre Title</label>
            <input className='border border-gray-300 p-1 rounded-[5px] outline-none focus:ring-1 focus:ring-green-400'
             type="text" placeholder='Ex :- Clothes' value={title} onChange={storeInput} />

            <label className='text-xl font-medium' >Entre Description</label>
            <textarea className='border border-gray-300 p-1 rounded-[5px] outline-none focus:ring-1 focus:ring-green-400'
             rows='5' col = '5' value={des} onChange={storeDes} ></textarea>

             <select className='text-xl font-medium border border-gray-300 p-1 rounded-[5px] outline-none focus:ring-1 focus:ring-green-400'
             value={category} onChange={storeCategory} >
                <option value="">Select Category</option>
               <option value="Food">🍔 Food</option>
               <option value="Groceries">🛒 Groceries</option>
               <option value="Shopping">🛍️ Shopping</option>
               <option value="Transport">🚗 Transport</option>
               <option value="Rent">🏠 Rent</option>
               <option value="Bills">💡 Bills</option>
               <option value="Recharge">📱 Recharge</option>
               <option value="Subscription">📺 Subscription</option>
               <option value="Entertainment">🎬 Entertainment</option>
               <option value="Travel">✈️ Travel</option>
               <option value="Medical">💊 Medical</option>
               <option value="Education">📚 Education</option>
               <option value="Personal Care">🧴 Personal Care</option>
               <option value="Party">🎉 Party</option>
               <option value="Gym & Fitness">🏋️ Gym & Fitness</option>
               <option value="Home Maintenance">🔧 Home Maintenance</option>
               <option value="Others">📦 Others</option>
             </select>
           
            <label className='text-xl font-medium' >Entre Amount</label>
            <input className='border border-gray-300 p-1 rounded-[5px] outline-none focus:ring-1 focus:ring-green-400'
             type="number" placeholder='Ex :- 5200' value={amount} onChange={storeAmount} />

            <label className='text-xl font-medium' >Select Date</label>
            <input className='border border-gray-300 p-1 rounded-[5px] outline-none focus:ring-1 focus:ring-green-400' 
             type="date" value={date} onChange={storeDate} />

            <button className='bg-green-400 p-2 rounded-l text-xl hover:bg-green-600 hover:cursor-pointer'>Add Expense</button>

        </form>
    </div>

    </>
  )
}

export default Expense_form
