import React from 'react'
import { useState } from 'react'
import axios from 'axios';
import toast,{Toaster} from 'react-hot-toast';

const Income_form = ({ onClose }) => {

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
                type:"income",
                category:category
            },{
              withCredentials: true
           })

            if(response){
            toast.success("Income Added Successfully",{
                duration:2000
           })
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
            <h1 className='text-xl text-center font-semibold' >Add Income</h1>

            <label className='text-xl font-medium' >Entre Title</label>
            <input className='border border-gray-300 p-1 rounded-[5px] outline-none focus:ring-1 focus:ring-green-400'
             type="text" placeholder='Ex :- job' value={title} onChange={storeInput} />

            <label className='text-xl font-medium' >Entre Description</label>
            <textarea className='border border-gray-300 p-1 rounded-[5px] outline-none focus:ring-1 focus:ring-green-400'
             rows='5' col = '5' value={des} onChange={storeDes} ></textarea>

             <select className='text-xl font-medium border border-gray-300 p-1 rounded-[5px] outline-none focus:ring-1 focus:ring-green-400'
             value={category} onChange={storeCategory} >
                <option value="">Select Category</option>
                <option value="Full-Time Job">💼 Full-Time Job</option>
                <option value="Part-Time Job">🕒 Part-Time Job</option>
                <option value="Freelancing">💻 Freelancing</option>
                <option value="Rent">🏠 Rent</option>
                <option value="Business">🏢 Business</option>
                <option value="Content-Creation">🎥 Content Creation</option>
                <option value="Interest">🏦 Interest</option>
                <option value="Trading">📊 Trading</option>
                <option value="Scholarship">🎓 Scholarship</option>
                <option value="Other">📦 Other</option>
             </select>
           
            <label className='text-xl font-medium' >Entre Amount</label>
            <input className='border border-gray-300 p-1 rounded-[5px] outline-none focus:ring-1 focus:ring-green-400'
             type="number" placeholder='Ex :- 5200' value={amount} onChange={storeAmount} />

            <label className='text-xl font-medium' >Select Date</label>
            <input className='border border-gray-300 p-1 rounded-[5px] outline-none focus:ring-1 focus:ring-green-400' 
             type="date" value={date} onChange={storeDate} />

            <button className='bg-green-400 p-2 rounded-l text-xl hover:bg-green-600 hover:cursor-pointer'>Add Income</button>

        </form>
    </div>

    </>
  )
}

export default Income_form
