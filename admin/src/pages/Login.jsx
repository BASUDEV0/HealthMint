import React, { useContext } from 'react'
import { assets } from '../assets/assets'
import { useState } from 'react'
import { AdminContext } from '../context/AdminContext';
import axios from "axios"
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import { DoctorContext } from '../context/DoctorContext';
const Login = () => {

    // states
    const [state, setState] = useState("Admin");
    const navigate = useNavigate()
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const { setToken, Token, backendUrl } = useContext(AdminContext);
    const { dToken, setDToken, backendUrl: doctorBackendUrl } = useContext(DoctorContext)

    const onSubmitHandler = async (e) => {
        e.preventDefault();

        try {
            if (state === "Admin") {
                const { data } = await axios.post(backendUrl + "/api/admin/login", { email, password });

                if (data.success) {
                    localStorage.setItem("token", data.token);
                    setToken(data.token);
                    // navigate("/admin-dashboard");
                } else {
                    toast.error(data.message);
                }
            }

            // Doctor login
            else {
                const { data } = await axios.post(doctorBackendUrl + "/api/doctor/login", { email, password });

                if (data.success) {
                    localStorage.setItem("dToken", data.dToken);
                    setDToken(data.dToken)
                    console.log(data.dToken)

                } else {
                    toast.error(data.message);
                }
            }
        }

        catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    };

    return (
        <form onSubmit={onSubmitHandler} className='min-h-[80vh] flex items-center'>
            <div className='flex flex-col gap-3 p-8 m-auto items-start min-w-[340px] sm:min-w-96 border rounded-md text-gray-400 text-sm shadow-lg '>
                <p className='text-2xl font-semibold m-auto text-blue-600'><span>{state}</span>Login</p>
                <div className='flex flex-col gap-2 w-full '>
                    <p className='text-xl font-semibold'>Email</p>
                    <input value={email} onChange={(e) => setEmail(e.target.value)} type="email" required className='border border-gray-400 rounded-md w-full p-2 mt-1' />
                </div>
                <div className='flex flex-col gap-2 w-full' >
                    <p className='text-xl font-semibold'>Password</p>
                    <input type="password"
                        value={password} onChange={(e) => setPassword(e.target.value)}
                        required className='border border-gray-400 rounded-md w-full p-2 mt-1' />
                </div>
                <button className='w-full border bg-blue-600 rounded-md p-2 text-white text-base hover:bg-blue-800'>Login</button>
                {
                    state === "Admin" ? <p>Doctor Login <span className='text-base text-blue-500 underline cursor-pointer' onClick={() => setState("Doctor")}>Click here</span>
                    </p>
                        : <p>Admin Login<span className='text-base text-blue-500 underline cursor-pointer ml-2' onClick={() => setState("Admin")}>Click here </span></p>
                }
            </div>
        </form>
    )
}

export default Login