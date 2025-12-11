import React from 'react'
import { assets } from '../assets/assets'
import { Link } from 'react-router-dom'

const Header = () => {
    return (
        <div className=' flex flex-col md:flex-row flex-wrap bg-purple-500 rounded-lg px-6 md:px-10 lg:px-20  '>
            {/* left side */}

            <div className='md:w-1/2 flex flex-col items-start justify-center gap-4 py-10 m-auto md:py-[10vw] md:mb-[-30px]'>
                <p className='text-3xl md:text-4xl lg:text-5xl text-white font-semibold leading-tight md:leading-tight lg:leading-tight'>
                    Book Appointment <br /> With Trusted Doctors
                </p>
                <div className='flex flex-col md:flex-row  items-center gap-3 text-white text-sm font-light'>
                    <img src={assets.group_profiles} alt="" className='w-28' />

                    <p className='text-sm font-semibold text-yellow-300'>Simply browse through our extensive list of trusted doctors,<br className='hidden md:block' />schedule your appointment hassle-free </p>
                </div>
                <a href="#speciality" className='flex items-center gap-2  py-3  bg-white px-4 rounded-full text-gray-600 text-sm m-auto md:m-0 hover: scale-105 transition-all duration-300'>
                    Book appointment
                    <img src={assets.arrow_icon} alt="" className='w-3' />
                </a>
            </div>

            {/* right side */}

            <div className='md:w-1/2 relative '>
                <img src={assets.header_img} alt="" className='w-full md:absolute rounded-lg bottom-0 h-auto ' />
            </div>

        </div>
    )
}

export default Header