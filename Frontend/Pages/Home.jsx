import React from 'react'
import Header from '../Components/Header'
import Income_form from '../Components/Income_form'
import Expense_form from '../Components/Expense_form'
import toast,{Toaster} from 'react-hot-toast'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import Pie_chart from '../Chart/Pie_chart'

const Home = () => {

    const [incomeModel,setIncomeModel] = useState(false);
    const [expenseModel,setExpenseModel] = useState(false);

  return (
   
    <>
    <div className='h-screen w-screen bg-green-100' >

       <div className='text-center text-2xl font-bold bg-green-300 p-2' >
        <h1>Expense Tracker , Track your Income and Expanse</h1>
       </div>

       <div className='min-h-screen flex'>
        
        <div className='w-[200px] bg-gray-100 text-2xl font-semibold p-2' >
            <h1 className='hover:cursor-pointer hover:text-green-600 p-3 pl-6' >Home</h1>
            <h1 className='hover:cursor-pointer hover:text-green-600 p-3 pl-6' >Income</h1>
            <h1 className='hover:cursor-pointer hover:text-green-600 p-3 pl-6' >Expense</h1>
            <h1 className='hover:cursor-pointer hover:text-green-600 p-3 pl-6' >Profile</h1>
        </div>

        <div className='flex-1 bg-green-100 gap-4 my-4' >
               <Header />
               <h1 className='border border-green-500 my-3' ></h1>

             {/* Here i want to show income form and expense form */}
             <div className='bg-green-200 min-w-full min-h-30 p-4 my-4'  >
            <div className='flex flex-col items-center gap-3' >

              <h1 className='text-xl font-bold text-center'>
              Add Your Transaction
              </h1>

              <h1 className='text-2xl font-semibold text-center' >Every transaction matters, Add your income or expenses and keep your finances organized.</h1>

              <div className='flex flex-row justify-between gap-25' >
              <button className='flex items-center gap-1 bg-green-400 rounded-md p-2 text-white hover:cursor-pointer hover:bg-green-600' 
              onClick={() => setIncomeModel(true)} ><Plus size={20} />Add Income </button>
              <button className='flex items-center gap-1 bg-red-500 rounded-md p-2 text-white hover:cursor-pointer hover:bg-red-700'
              onClick={() => {setExpenseModel(true)}} ><Plus size={20} />Add Transactions</button>
              </div>             
               
              
               {incomeModel && (
                <div className='fixed inset-0 bg-black/30 backdrop-blur-lg flex justify-center items-center z-50' >
                  <Income_form onClose = {() => setIncomeModel(false)} />
                </div>
               )}

               {expenseModel && (
                 <div className='fixed inset-0 bg-black/30 backdrop-blur-lg flex justify-center items-center z-50' >
                  <Expense_form onClose={() => setExpenseModel(false)} />
                </div>
               )}

            </div>
             </div>

             {/* Here we will add charts first pie chart and second is line chart */}
             <div className='absolute left-[200px] right-0' >
              <Pie_chart />
             </div>

      </div>      
     </div>

    </div>
    </>
   
  )
}

export default Home
