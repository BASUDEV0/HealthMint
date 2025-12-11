import React, { useState } from 'react'
import { useContext } from 'react';
import axios from "axios"
import { AppContext } from '../context/AppContext';
import { toast } from 'react-toastify';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const { token, setToken, backendUrl } = useContext(AppContext)
  const [state, setState] = useState("Sign Up");
  const [email, setEmail] = useState("")
  const [name, setName] = useState("")
  const naviagte = useNavigate()
  const [password, setPassword] = useState("")

  const onSubmitHandler = async (e) => {
    e.preventDefault()
    try {
      if (state === "Sign Up") {
        const { data } = await axios.post(backendUrl + "/api/user/register", { name, password, email })
        if (data.success) {
          toast.success("user is created")
          localStorage.setItem("token", data.token)
          setToken(data.token)
        } else {
          toast.error(data.message)
        }
      }
      else {
        const { data } = await axios.post(backendUrl + "/api/user/login", { password, email })
        if (data.success) {
          localStorage.setItem("token", data.token)
          setToken(data.token)
        } else {
          toast.error(data.message)
        }
      }
    } catch (error) {
      toast.error(error.message)
    }

  }

  useEffect(() => {
    if (token) {
      naviagte("/")
    }
  }, [token])
  return (
    <form className='min-h-[80vh] flex items-center' onSubmit={onSubmitHandler}>
      <div className='flex flex-col gap-3 m-auto items-start p-8 min-w-[340px] sm:min-w-96 border rounded-xl text-zinc-600 text-sm shadow-lg'>
        <p className='text-2xl font-semibold'>{state === "Sign Up" ? "Create Account" : "Login"}</p>
        <p>Please {state === "Sign up" ? "sign up" : "log in"}  to book appointment</p>
        {
          state === "Sign Up" &&
          <div className='w-full'>
            <p>Full Name</p>
            <input className=" border w-full outline-none border-x-zinc-400 rounded p-2 mt-1" type="text" value={name} required onChange={(e) => setName(e.target.value)} />
          </div>
        }
        <div className='w-full'>
          <p>Email</p>
          <input className=" border w-full outline-none border-x-zinc-400 rounded p-2 mt-1" type="email" value={email} required onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div className='w-full'>
          <p>Password</p>
          <input className=" border w-full outline-none border-x-zinc-400 rounded p-2 mt-1" type="password" value={password} required onChange={(e) => setPassword(e.target.value)} />
        </div>
        <button type='submit'
          className='bg-blue-600 text-white w-full py-2 rounded-md text-base'>{state === "Sign Up" ? "Create Account" : "Login"}</button>
        {state === "Sign Up" ? <p>Already have an account?<span onClick={() => setState("Login")}
          className='text-blue-500 underline cursor-pointer'> Login here</span>
        </p>
          : <p>Cretae an new account ?<span
            onClick={() => setState("Sign Up")}
            className='text-blue-500 underline cursor-pointer'>Click here</span></p>}
      </div>

    </form>
  )
}

export default Login