import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { ServerUrl } from '../App';
import axios from 'axios';
import { useState } from 'react';
import { FaArrowLeft } from 'react-icons/fa';

const InterviewHistory = () => {

    const [interviews, setInterviews] = useState([])
    const navigate = useNavigate();

    useEffect(() => {
        const getMyInterviews = async () => {

            try {


                const result = await axios.get(ServerUrl + "/api/interview/get-interview", { withCredentials: "true" })
                console.log("Interviews Fetched");

                console.log(result.data);
                setInterviews(result.data)

            } catch (error) {
                console.log("Error in getting interviews", error);

            }

        }
        getMyInterviews()
    }, [])


    return (
        <div className='min-h-screen bg-linear-to-br from-gray-50 to-emerald-50 py-10'>

            <div className='w-[90vw] lg:w-[70vw] max-w-[90%] mx-auto'>

                <div className='mb-10 w-full flex items-start gap-4 flex-wrap'>
                    <button className='mt-1 p-3 rounded-full bg-white shadow hover:shadow-md transition'>
                        <FaArrowLeft className='text-gray-600' />
                    </button>
                    <div>
                        <h1 className='text-3xl font-semibold text-gray-700 flex-nowrap'>Interview History</h1>
                        <p className='text-gray-500 text-sm mt-2'>Your Interview History</p>
                    </div>
                </div>

                {interviews.length === 0 ?
                    <div className='bg-white p-10 rounded-2xl shadow text-center'>
                        <p className='text-gray-500'>
                            No Interviews Found
                        </p>

                    </div> :
                    <div className='grid gap-6'>
                        {interviews.map((item,index) => (
                            
                       
                        <div key={index} 
                        onClick={()=>navigate(`/report/${item._id}`)}
                        
                        className='bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 cursor-pointer border-gray-100 border bg-red-300 '>

                            <div className='flex flex-col md:flex-row md:items-center md:justify-between gap-4 '>

                                <div>
                                    <h3 className='text-lg font-semibold text-gray-800'>{item.role}</h3>

                                    <p className='text-gray-500 text-sm mt-2'>{item.experience} . {item.mode}</p>

                                    <p className='text-gray-500 text-sm mt-2'>{new Date(item.createdAt).toLocaleDateString()}</p>

                                    </div>

                                    <div className='flex items-center gap-6'>

                                        <div className='text-right'>

                                            <p className='text-xl font-bold text-emerald-600 '>
                                                {item.finalScore || "0"}/10
                                            </p>
                                            <p className='text-xs text-gray-400'>
                                                Overall Score
                                            </p>

                                            </div>
                                            <span className={`px-4 py-1 rounded-full text-xs font-medium ${item.status === "Completed" ? "bg-green-100 text-green-600" : "bg-red-100 text-red-600"}`}>

                                                {item.status}

                                            </span>







                                        </div>

                                </div>



                        </div>
                        )
                        )}

                    </div>
                    }

            </div>



        </div>
    )
}

export default InterviewHistory
