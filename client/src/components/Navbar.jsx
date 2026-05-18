import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import {motion} from "motion/react"
import { BsRobot , BsCoin } from 'react-icons/bs'
import {HiOutlineLogout} from "react-icons/hi"
import {FaUserAstronaut} from "react-icons/fa"
import { useNavigate } from 'react-router-dom'
import { ServerUrl } from '../App'
import { setUserData } from '../redux/userSlice'
import axios from 'axios'
import AuthModel from './AuthModel'
const Navbar = () => {

    const {userData}=useSelector((state)=>state.user)
    const [showCreditPopup,setShowCreditPopup]=useState(false)
    const[showUserPopup,setShowUserPopup]=useState(false)
    const navigate=useNavigate()
    const dispatch=useDispatch()
    const[showAuthModel,setShowAuthModel]=useState(false)
     const handleLogout=async()=>{
        try {
            await axios.get(ServerUrl+ "/api/auth/logout",{withCredentials:true})
            dispatch(setUserData(null))
            setShowCreditPopup(false)
            setShowUserPopup(false)
             navigate("/")
            
        } catch (error) {
            console.log("Error in logout",error);
            
        }
     }

  return (
    <div className=' flex justify-center px-4 pt-6'>

      <motion.div
      initial={{ opacity: 0, y: -40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1.05 }}
      
      className='w-full max-w-6xl bg-white rounded-[24px] shadow-sm border border-gray-200 px-8 py-4 flex justify-between items-center relative'>

     <div className='flex items-center gap-3 cursor-pointer '>
        <div className='bg-black text-white p-2 rounded-2xl'>
        <BsRobot size={18} />
        </div>
        <h2 className='text-lg  font-semibold hidden md:block text-gray-700'>InterviewIQ.AI</h2>

     </div>   

     <div className='flex items-center gap-6'>

        <div className='relative'>
            <button onClick={()=>{
                if(!userData){
                    setShowAuthModel(true)
                    return;
                }

                setShowCreditPopup(!showCreditPopup); 
                setShowUserPopup(false);}} className='flex items-center gap-1 text-gray-600 bg-gray-100 px-3 py-1 rounded-full'>
            <BsCoin size={16} />
            <span className='text-sm font-medium'>{userData?. credits || 0}</span>
            </button>
            {showCreditPopup && (
                <div className='absolute right-[-50px] mt-3 w-64 bg-white shadow-xl border border-gray-200 rounded-2xl p-5 z-50'>
                    <p className='text-gray-600 text-sm'>Need more credits?</p>
                    <button onClick={() => navigate('/pricing')} className='mt-3 w-full bg-green-600 text-white py-2 rounded-full text-sm font-medium'>Buy Credits</button>
                </div>
            )}
        </div>

        <div className='relative'>
            <button onClick={()=>{
                if(!userData){
                    setShowAuthModel(true)
                    return;
                }
                setShowUserPopup(!showUserPopup);
                setShowCreditPopup(false);
            }} className='flex items-center gap-1 text-white bg-black px-3 py-1 rounded-full'>
            {userData? userData?.name.slice(0,1).toUpperCase() : <FaUserAstronaut size={16} />}
            </button>
            {showUserPopup && (
                <div className='absolute right-0 mt-3 w-64 bg-white shadow-xl border border-gray-200 rounded-2xl p-5 z-50'>
                    <p className='text-md text-blue-500 font- mb-1 '>{userData?.name || 'User'}</p>

                    <button onClick={()=>navigate("/history")} className='w-full text-left text-sm py-2 hover:text-black text-gray-600'>

                        Interview History

                    </button>
                    <button onClick={handleLogout} className='w-full text-left text-sm py-2 flex items-center gap-2 text-red-500'>
                        <HiOutlineLogout size={16} />
                        Logout

                    </button>
                </div>
            )}
        </div>


     

     </div>



        </motion.div>  
        {showAuthModel && <AuthModel onClose={()=>setShowAuthModel(false)} />}
      
    </div>
  )
}

export default Navbar
