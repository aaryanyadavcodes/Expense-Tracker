import React from 'react'
import {TrendingUp,TrendingDown,Wallet,PiggyBank} from 'lucide-react'

const Header = () => {
  return (
    <div>
      
       <div className='flex justify-around' >
      
                      <div className='flex flex-col gap-1 p-2 bg-green-200 border border-green-400 w-64 rounded-2xl m-2 text-l font-medium' >
                          <div className='flex justify-between' >
                              <h1>Remaining Amount</h1>
                              <Wallet size={20} strokeWidth={2} />
                          </div>
                          <p>Rs. 55000</p>
                          <p className='border border-green-400' ></p>
                          <p>Your Remaining Amount</p>
                  </div>
      
                     <div className='flex flex-col gap-1 p-2 bg-green-200 border border-green-400 w-64 rounded-2xl m-2 text-l font-medium' >
                          <div className='flex justify-between' >
                              <h1>Total Income</h1>
                              <TrendingUp size={20} strokeWidth={2} />
                          </div>
                          <p>Rs. 55000</p>
                          <p className='border border-green-400' ></p>
                          <p>Your Total Earning</p>
                  </div>
      
                  
                     <div className='flex flex-col gap-1 p-2 bg-green-200 border border-green-400 w-64 rounded-2xl m-2 text-l font-medium' >
                          <div className='flex justify-between' >
                              <h1>Total Expense</h1>
                              <TrendingDown size={20} strokeWidth={2} />
                          </div>
                          <p>Rs. 55000</p>
                          <p className='border border-green-400' ></p>
                          <p>Your Total Expense</p>
                  </div>
      
      
                     <div className='flex flex-col gap-1 p-2 bg-green-200 border border-green-400 w-64 rounded-2xl m-2 text-l font-medium' >
                          <div className='flex justify-between' >
                              <h1>Saving Rate</h1>
                              <PiggyBank size={20} strokeWidth={2} />
                          </div>
                          <p>55%</p>
                          <p className='border border-green-400' ></p>
                          <div className='flex' >
                              <p>Your saving Percentage</p>
                          </div>
                  </div>
      
                      </div>

    </div>
  )
}

export default Header
