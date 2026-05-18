import React from 'react'
import Navbar from '../components/Navbar'
import { motion } from "motion/react"
import { useSelector } from 'react-redux'
import {
  BsRobot,
  BsMic,
  BsClock,
  BsBarChart,
  BsFileEarmarkText,

} from 'react-icons/bs'
import { HiSparkles } from 'react-icons/hi'
import { useState } from 'react'
import AuthModel from '../components/AuthModel'
import { useNavigate } from 'react-router-dom'
import evalImg from "../assets/credit.png"
import resumeImg from "../assets/resume.png"
import voiceImg from "../assets/tech.png"
import analyticsImg from "../assets/MM.png"
import Footer from '../components/Footer'


const Home = () => {
  const { userData } = useSelector((state) => state.user)
  const [showAuthModel, setShowAuthModel] = useState(false)
  const navigate = useNavigate()
  return (
    <div className='min-h-screen bg-[#f3f3f3] flex flex-col'>

      <Navbar />
      <div className='flex-1 px-6 py-20'>
        <div className='max-w-6xl mx-auto'>
          <div className='flex justify-center mb-6'>
            <div className='bg-gray-100 text-gray-600 text-sm px-4 py-2 rounded-full flex items-center gap-2'>
              <HiSparkles size={16} className='bg-green-50 text-green-600' />
              AI Powered Interview Preparation

            </div>
          </div>
          <div className='text-center mb-28'>
            <motion.h1
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.05 }}
              className='text-4xl md:text-6xl font-semibold leading-tight max-w-4xl mx-auto'>
              Practice Interview With
              <span className='bg-green-100 text-green-600 px-4 py-1 rounded-full inline-flex items-center gap-4 '>
                <span className='bg-green-100 text-green-600 p-2 rounded-2xl'>
                  AI Smart Interview
                </span>

              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: -40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.05, delay: 0.3 }}
              className='text-gray-500 mt-6 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed'>
              Get personalized interview questions and feedback based on your resume and job description. Practice anytime, anywhere with our AI-powered interview platform.
            </motion.p>

            <div className='flex flex-wrap justify-center gap-4 mt-10 '>
              <motion.button
                whileHover={{ opacity: 0.9, scale: 1.03 }}
                whileTap={{ opacity: 1, scale: 0.98 }}
                onClick={() => {
                  if (!userData) {
                    setShowAuthModel(true)
                    return;
                  }
                  navigate("/interview")
                }}
                className='bg-black text-white px-10 py-3 rounded-full hover:opacity-90 transition shadow-md'>
                Get Started
              </motion.button>
              <motion.button
                whileHover={{ opacity: 0.9, scale: 1.03 }}
                whileTap={{ opacity: 1, scale: 0.98 }}
                onClick={() => {
                  if (!userData) {
                    setShowAuthModel(true)
                    return;
                  }
                  navigate("/history")
                }}
                className='border border-gray-300 px-10 py-3 rounded-full hover:bg-gray-100 transition shadow-md'>
                View History
              </motion.button>
            </div>
          </div>
          <div className='flex flex-col md:flex-row justify-center items-center gap-10 mb-28'>
            {

              [
                {
                  icon: <BsRobot size={24} />,
                  step: "STEP 1",
                  title: "Role & Experience Selection",
                  desc: "AI adjusts difficulty based on selected job role."
                },
                {
                  icon: <BsMic size={24} />,
                  step: "STEP 2",
                  title: "Smart Voice Interview",
                  desc: "Dynamic follow-up questions based on your answers."
                },
                {
                  icon: <BsClock size={24} />,
                  step: "STEP 3",
                  title: "Real-Time Feedback",
                  desc: "Get instant AI-powered interview analysis and scoring."
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6 + index * 0.2 }}
                  whileHover={{ rotate: 0, scale: 1.06 }}
                  className={`
    relative bg-white rounded-3xl border-2 border-green-100
    hover:border-green-500 p-10 w-80 max-w-[90%] shadow-md
    hover:shadow-2xl transition-all duration-300
    ${index === 0 ? "rotate-[-4deg]" : ""}
    ${index === 1 ? "rotate-[3deg] md:-mt-6 shadow-xl" : ""}
    ${index === 2 ? "rotate-[-3deg]" : ""}
  `}
                >
                  <div className='absolute -top-8 left-1/2 -translate-x-1/2 bg-green-100 text-green-600 p-3 rounded-full w-16 h-16 flex items-center justify-center shadow-lg border-2 border-green-200'>
                    {item.icon}
                  </div>
                  <p className='text-xs text-green-600 font-medium mb-2'>{item.step}</p>
                  <h3 className='text-lg font-semibold mb-2'>{item.title}</h3>
                  <p className='text-gray-500 text-sm'>{item.desc}</p>
                </motion.div>
              ))



            }
          </div>

          <div className='max-w-6xl mx-auto  justify-center items-center gap-10 mb-28'>
            <motion.h2

              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className='text-3xl font-semibold text-green-700 mb-6 text-center'>
              Why Choose InterviewIQ.AI?
            </motion.h2>

            <div className='grid md:grid-cols-2 gap-10'>
              {

                [
                  {
                    image: evalImg,
                    icon: <BsBarChart size={20} />,
                    title: "AI Answer Evaluation",
                    desc: "Scores communication, technical accuracy and confidence."
                  },
                  {
                    image: resumeImg,
                    icon: <BsFileEarmarkText size={20} />,
                    title: "Resume Based Interview",
                    desc: "Project-specific questions based on your uploaded resume."
                  },
                  {
                    image: voiceImg,
                    icon: <BsMic size={20} />,
                    title: "Voice Interaction",
                    desc: "Practice realistic interviews using AI voice conversations."
                  },
                  {
                    image: analyticsImg,
                    icon: <BsClock size={20} />,
                    title: "Performance Analytics",
                    desc: "Track interview progress and improve weak areas over time."
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 + index * 0.2 }}
                    className='bg-white rounded-3xl border border-gray-200 p-6 flex flex-row items-center gap-4 shadow-md'
                  >
                    <img
                      src={item.image}
                      alt={item.title}
                      className='w-40 h-40 object-cover rounded-lg'
                    />

                    <div className='flex flex-col'>

                      <div className='flex items-center gap-2 text-green-600'>
                        {item.icon}
                        <h3 className='text-lg font-semibold'>{item.title}</h3>
                      </div>

                      <p className='text-gray-500 text-sm mt-2'>
                        {item.desc}
                      </p>

                    </div>
                  </motion.div>
                ))

              }
            </div>
          </div>


          <div className='max-w-6xl mx-auto  justify-center items-center gap-10 mb-28'>
            <motion.h2

              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className='text-3xl font-semibold text-gray-600 mb-6 text-center'>
              Mutiple Interview

              <span className=' text-green-600 p-2 rounded-2xl'>
                Modes


              </span>
            </motion.h2>

            <div className='grid md:grid-cols-2 gap-10'>
              {

                [
                  {
                    image: evalImg,
                    icon: <BsBarChart size={20} />,
                    title: "AI Answer Evaluation",
                    desc: "Scores communication, technical accuracy and confidence."
                  },
                  {
                    image: resumeImg,
                    icon: <BsFileEarmarkText size={20} />,
                    title: "Resume Based Interview",
                    desc: "Project-specific questions based on your uploaded resume."
                  },
                  {
                    image: voiceImg,
                    icon: <BsMic size={20} />,
                    title: "Voice Interaction",
                    desc: "Practice realistic interviews using AI voice conversations."
                  },
                  {
                    image: analyticsImg,
                    icon: <BsClock size={20} />,
                    title: "Performance Analytics",
                    desc: "Track interview progress and improve weak areas over time."
                  }
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 + index * 0.2 }}
                    className='bg-white rounded-3xl border border-gray-200 p-6 flex flex-row items-center gap-4 shadow-md'
                  >


                    <div className='flex flex-nowrap items-center gap-4'>

                      <div className=' text-green-600'>
                        <div className=' p-2 rounded-full'>
                          {item.icon}
                        </div>

                        

                        <div className='flex flex-col flex items-start gap-2'>
                          <h3 className='text-lg font-semibold'>
                            {item.title}
                          </h3>

                          <p className='text-gray-500 text-sm mt-2'>
                            {item.desc}
                          </p>
                        </div>

                      </div>

                      <img
                        src={item.image}
                        alt={item.title}
                        className='w-40 h-40 object-cover rounded-lg'
                      />

                    </div>
                  </motion.div>
                ))

              }
            </div>
          </div>




        </div>



        {showAuthModel && <AuthModel onClose={() => setShowAuthModel(false)} />}

          <Footer />

      </div >
    </div>





  )
}

export default Home
