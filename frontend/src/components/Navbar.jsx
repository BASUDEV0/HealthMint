import React, { useState } from 'react'
import { assets } from '../assets/assets'
import { NavLink, useNavigate } from 'react-router-dom'
import { useContext } from 'react'
import { AppContext } from '../context/AppContext'

const Navbar = () => {
    const [showMenu, setShowMenu] = useState(false)
    const navigate = useNavigate()
    const { token, setToken, userData } = useContext(AppContext)


    const logOut = () => {
        setToken(false);
        localStorage.removeItem("token")
    }

    return (
        <div className='flex justify-between items-center text-sm py-4 mb-5 border-b border-b-gray-400' >
            <img onClick={() => navigate("/")} src={assets.logo} alt="" className='w-44 cursor-pointer' />
            <ul className=' hidden md:flex items-start gap-5 font-medium'>
                <NavLink to="/">
                    <li className='py-1'>Home</li>
                    <hr className=' hidden border-none outline-none h-0.5 bg-blue-600 g-primary w-3/5 m-auto' />
                </NavLink>
                <NavLink to="/doctors">
                    <li className='py-1'>All Doctors</li>
                    <hr className=' hidden border-none outline-none h-0.5 bg-blue-600  w-3/5 m-auto' />
                </NavLink>
                <NavLink to="/about">
                    <li className='py-1'>About</li>
                    <hr className=' hidden border-none outline-none h-0.5 bg-blue-600  w-3/5 m-auto' />
                </NavLink>
                <NavLink to="/contact">
                    <li className='py-1'>Contact</li>
                    <hr className=' hidden border-none outline-none h-0.5 bg-blue-600 w-3/5 m-auto' />
                </NavLink>
            </ul>
            <div className=' flex items-center gap-4'>
                {
                    token ? <div className='flex items-center gap-2 cursor-pointer group relative'>
                        <img src={userData.image} alt="" className='w-8 rounded-full' />
                        <img src={assets.dropdown_icon} alt="" className='w-2.5 ' />
                        <div className='absolute top-0 right-0 pt-14 text-base font-medium text-gray-600 z-20 hidden group-hover:block '>
                            <div className='min-w-48 bg-stone-100 rounded flex flex-col gap-4 p-4'>
                                <p className='hover:text-black cursor-pointer' onClick={() => navigate("/my-profile")} >My Profile</p>
                                <p onClick={() => navigate("/my-appointment")} className='hover:text-black cursor-pointer'>MyAppointment</p>
                                <p className='hover:text-black cursor-pointer' onClick={logOut}>Logout</p>
                            </div>
                        </div>
                    </div>
                        : <button className="bg-blue-700 text-white  px-8 py-3 rounded-full font-light hidden md:block cursor-pointer" onClick={() => navigate("/login")}>Create Account</button>
                }
                <img src={assets.menu_icon} alt="" className=' ml-3 cursor-pointer w-6 md:hidden' onClick={() => setShowMenu(true)} />

                {/* mobile menu  */}

                <div className={` ${showMenu ? "fixed w-full" : "h-0 w-0"} md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all`}>
                    <div className='flex items-center justify-between px-5 py-4'>
                        <img src={assets.logo} alt="" className='w-36' />
                        <img src={assets.cross_icon} alt="" onClick={() => setShowMenu(false)} className='w-7 cursor-pointer    ' />
                    </div>
                    <ul className='flex flex-col gap-2 items-center mt-5 px-5 text-lg  font-medium'>
                        <NavLink to="/" onClick={() => setShowMenu(false)}><p className="px-4 py-2 rounded-md inline-block">Home</p></NavLink>
                        <NavLink to="/doctors" onClick={() => setShowMenu(false)} ><p className="px-4 py-2 rounded-md inline-block">All Doctors</p></NavLink>
                        <NavLink to="/about" onClick={() => setShowMenu(false)} ><p className="px-4 py-2 rounded-md inline-block">About</p></NavLink>
                        <NavLink to="/contact" onClick={() => setShowMenu(false)} ><p className="px-4 py-2 rounded-md inline-block">Contact</p></NavLink>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Navbar