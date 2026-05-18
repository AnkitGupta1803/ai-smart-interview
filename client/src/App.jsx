import React, { use, useEffect } from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Auth from './pages/Auth'
import axios from 'axios'
import { useDispatch } from 'react-redux'
import { setUserData } from './redux/userSlice'
import InterviewPage from './pages/InterviewPage'
import InterviewHistory from './pages/InterviewHistory'
import Pricing from './pages/Pricing'
import InterviewReport from './pages/InterviewReport'


export const ServerUrl = "http://localhost:8000"



const App = () => {

  const dispatch = useDispatch()

  useEffect(() => {

    const getCurrentUser = async () => {

      try {

        const result = await axios.get(`${ServerUrl}/api/users/current-user`, { withCredentials: true })


        dispatch(setUserData(result.data.user))

      } catch (error) {
        console.log("Error in fetching current user", error);
        dispatch(setUserData(null))

      }

    }
    getCurrentUser()

  }, [dispatch])
  return (
    <Routes>
      <Route path='/' element={<Home />} />
      <Route path='/auth' element={<Auth />} />
      <Route path='/interview' element={<InterviewPage />} />
      <Route path='/history' element={<InterviewHistory />} />
      <Route path='/pricing' element={<Pricing />} />
      <Route path='/report/:id' element={<InterviewReport />} />




    </Routes>
  )
}

export default App
