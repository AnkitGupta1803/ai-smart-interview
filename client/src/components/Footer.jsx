import React from 'react'
import { BsRobot } from 'react-icons/bs'
const Footer = () => {
  return (
    <div className='bg-[#f3f3f3] flex justify-center px-4 pb-10 py-4 pt-10'>
        <div className='w-full max-w-6xl text-center text-gray-500 shadow-sm border border-gray-200 rounded-[24px] px-8 py-4 bg-white'>
            <div className='flex items-center justify-center gap-3 mb-4'>
                <div className='bg-black text-white p-2 rounded-2xl'>
                <BsRobot size={18} />
                </div>
                <h2 className='text-lg  font-semibold hidden md:block text-gray-700'>InterviewIQ.AI</h2>

             </div>   
             <p className='text-gary-500 text-sm max-w-xl mx-auto'>
                AI Smart Interview is an AI-powered interview preparation platform that provides personalized interview questions and feedback based on your resume and job description. Our mission is to help job seekers ace their interviews and land their dream jobs with confidence.
             </p>
         


            </div>

      
    </div>
  )
}

export default Footer
