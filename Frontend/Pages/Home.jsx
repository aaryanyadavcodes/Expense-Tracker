import React from 'react'
import {TrendingUp,TrendingDown,Wallet,PiggyBank} from 'lucide-react'
import Header from '../Components/Header'

const Home = () => {
  return (
   
    <>
    <div className='h-screen w-screen bg-green-100' >

       <div className='text-center text-2xl font-bold bg-green-300 p-2' >
        <h1>Expense Tracker , Track your Income and Expanse</h1>
       </div>

       <div className='min-h-screen flex'>
        
        <div className='w-[200px] bg-gray-100 text-2xl font-semibold p-2' >
            <h1 className='hover:cursor-pointer hover:text-green-600 pl-5' >Home</h1>
            <h1 className='hover:cursor-pointer hover:text-green-600 pl-5' >Income</h1>
            <h1 className='hover:cursor-pointer hover:text-green-600 pl-5' >Expense</h1>
            <h1 className='hover:cursor-pointer hover:text-green-600 pl-5' >Profile</h1>
        </div>

        <div className='flex-1 bg-green-100' >
               <Header />

        </div>
        
       </div>

    </div>
    </>
   
  )
}

export default Home
