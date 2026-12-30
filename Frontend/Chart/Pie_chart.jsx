import React from 'react'
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts";
import axios from 'axios';
import { useState,useEffect } from 'react';
import { MoveRight } from 'lucide-react';

const COLORS = ["#0088FE", "#00C49F", "#FFBB28","pink","red","green"];

const Pie_chart = () => {

     const [data,setData] = useState([]);
     const [chartType,setChartType] = useState("income") // ye pie chart ke liye backend se data lane ke liye use kar raha hu;

     useEffect(() =>{

      const fetch_backend_data = async () =>{
        try {
          
          const response = await axios.get(`http://localhost:4000/api/expense/total_category_${chartType}`,{
            withCredentials:true // axios request ke sath cookies bhi send karo;
          });

        // amount backend se string format me aa rha hai usko number me convert kar do;
        const result = response?.data?.data.map((item) =>{
          item.total_income = Number(item.total_income)
          return item;
        })

        //  setData(response)
        setData(result)
        console.log(result)

        } catch (error) {
          console.log(error)
        }
      }

      fetch_backend_data();

     },[chartType]) // jaise hi chartType change ho call kar dena backend API;


  return (
    // <div>
    //   <div className='flex flex-col absolute left-10 gap-5 py-2' >
    //     <button className='text-xl font-semibold bg-green-400 p-1 rounded-md hover:cursor-pointer hover:bg-green-600'
    //     onClick={() => setChartType("income")}
    //     >Show Income</button>
    //     <button className='text-xl font-semibold bg-red-500 p-1 rounded-md   hover:cursor-pointer hover:bg-red-700'
    //     onClick={() => setChartType("expense")}
    //     >Show Expense</button>
    //   </div>
    //   <ResponsiveContainer width="100%" height={450} >
    //     <PieChart>
    //       <Pie data={data}
    //            dataKey="total_income"
    //            nameKey="category"
    //            cx="50%"
    //            cy="50%"
    //            outerRadius={200}
    //       >

    //         {data.map((entry,index) =>( 
    //           <Cell key={entry.category} fill = {COLORS[index%COLORS.length]}/>
    //         ))}

    //       </Pie>
    //       <Tooltip />
    //        <Legend />
    //     </PieChart>
    //   </ResponsiveContainer>

    // </div>

      <div className='flex bg-green-200 justify-around h-120 p-2' >
                   <div className="w-1/2 h-full ">
                  
                    <div>
      <div className='flex flex-col absolute left-10 gap-5 py-2' >
        <button className='text-xl font-semibold bg-green-400 p-1 rounded-md hover:cursor-pointer hover:bg-green-600'
        onClick={() => setChartType("income")}
        >Show Income</button>
        <button className='text-xl font-semibold bg-red-500 p-1 rounded-md   hover:cursor-pointer hover:bg-red-700'
        onClick={() => setChartType("expense")}
        >Show Expense</button>
      </div>
      <ResponsiveContainer width="100%" height={450} >
        <PieChart>
          <Pie data={data}
               dataKey="total_income"
               nameKey="category"
               cx="50%"
               cy="50%"
               outerRadius={200}
          >

            {data.map((entry,index) =>( 
              <Cell key={entry.category} fill = {COLORS[index%COLORS.length]}/>
            ))}

          </Pie>
          <Tooltip />
           <Legend />
        </PieChart>
      </ResponsiveContainer>

    </div>

                   </div>

                   <div className=' min-w-100 h-110 bg-white overflow-y-scroll' >
                     <h1 className='text-xl font-semibold text-center p-2 ' >Your Expenses/Income </h1>
                     <p className='border border-black' ></p>  

                     <div className='flex flex-col gap-2 p-1 text-xl' >
                      {/* yaha pe jo data aa raha hai uspe map lagao */}
                      {
                        data.map((items,index) =>(
                            <div className='flex justify-between px-4 p-1'  key = {index} >
                            <h1 
                            style={ { color:COLORS[index] } }
                            >{items.category}</h1>
                            <h1 
                            style={ { color:COLORS[index] } }
                            ><MoveRight /></h1>
                            <h1
                            style={ { color:COLORS[index] } }
                            >{items.total_income}</h1>
                            </div>
                        ))
                      }
                     </div>

                   </div>
                  </div>

  )
}

export default Pie_chart
