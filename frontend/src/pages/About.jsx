import React from 'react'
import { assets } from '../assets/assets'

const About = () => {
  return (
    <div>
      <div className='text-center text-2xl pt-10 text-gray-500'>
        <p className=''>About <span className='text-gray-700 font-medium'>US</span></p>
      </div>
      <div className='my-10 flex flex-col md:flex-row gap-12 '>
        <img src={assets.about_image} alt="" className='w-full md:max-w-[360px] rounded-md' />
        <div className='flex flex-col justify-center gap-6 md:w-2/4 text-sm text-gray-600'>
          <p>We are a trusted healthcare appointment platform designed to make accessing medical care simple, fast, and convenient. Our mission is to connect patients with qualified doctors across various specialties, ensuring everyone gets the care they need without waiting in long queues.</p>
          <p>We provide a seamless online system where users can explore doctor profiles, check availability, and book appointments in just a few clicks. Our platform ensures transparency by displaying doctor experience, specializations, consultation fees, and real-time slot availability.</p>
          <b className='text-gray-800'>Our Vision</b>
          <p>We are committed to delivering a smooth and reliable healthcare experience. Your health, privacy, and time are our top priorities. We continuously improve our platform to offer secure bookings, accurate information, and easy access to trusted medical professionals.</p>
        </div>
      </div>

      {/*  */}
      <div className='text-xl my-4'>
        <p>WHY <span className='text-gray-600 font-semibold'>CHOOSE US</span></p>
      </div>
      <div className='flex flex-col md:flex-row mb-20 gap-4 '>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] rounded-lg hover:bg-linear-to-r from-blue-400 to-purple-200 transition-all duration-300 cursor-pointer  text-gray-600'>
          <b>EFFICIENCY</b>
          <p>Streomlined Appointment Scheduling That Fits into Your Busy Lifestyle.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] rounded-lg hover:bg-linear-to-r from-blue-400 to-purple-200 transition-all duration-300 cursor-pointer  text-gray-600 '>
          <b>CONVENIENCE</b>
          <p>Access To A Network Of Trusted Healthcare Professionals in Your Area.</p>
        </div>
        <div className='border px-10 md:px-16 py-8 sm:py-16 flex flex-col gap-5 text-[15px] rounded-lg hover:bg-linear-to-r from-blue-400 to-purple-200 transition-all duration-300 cursor-pointer  text-gray-600'>
          <b>PERSONALIZATION</b>
          <p>Tolored Recommendations And Reminders To Help You Stay On Top Of Your Health</p>
        </div>
      </div>

    </div>
  )
}

export default About