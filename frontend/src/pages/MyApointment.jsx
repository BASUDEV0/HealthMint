import React, { useContext } from 'react'
import { AppContext } from '../context/AppContext'
import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { useEffect } from 'react';

const MyApointment = () => {
  const { backendUrl, token, getDoctorsData } = useContext(AppContext);
  const [appointments, setAppointments] = useState([]);
  const months = [" ", "Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

  const slotDateFormat = (slotDate) => {
    const dateArray = slotDate.split("_")
    return dateArray[0] + "" + months[Number(dateArray[1])] + " " + dateArray[2]
  }

  // funtion for get user appointments
  const getUserAppointments = async () => {
    try {
      const { data } = await axios.get(backendUrl + "/api/user/appointments", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      if (data.success) {
        setAppointments(data.appointments.reverse())
        console.log(data.appointments)
      }
    } catch (error) {
      toast.error(error.messaage)
    }
  }

  const cancelAppoint = async (appointmentId) => {
    try {
      const { data } = await axios.post(backendUrl + "/api/user/cancel-appointment", { appointmentId }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      if (data.success) {
        toast.success(data.message)
        getUserAppointments()
        getDoctorsData()
      } else {
        toast.error(data.messaage)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    if (token) {
      getUserAppointments()
      // console.log("Data", getUserAppointments())
    }
  }, [token])
  return (
    <div>
      <p className='text-2xl mt-12 pb-3 font-medium text-zinc-700 border-b '>My Appointment</p>
      <div>
        {
          appointments.slice(0, 5).map((item, index) => (
            <div key={index} className='grid grid-cols-[1fr_2fr] gap-4 sm:flex sm:gap-6 py-3 border-b'>
              <div>
                <img src={item.docData.image} alt="" className='w-32 bg-indigo-50 rounded-md' />
              </div>
              <div className=' flex-1 text-sm text-gray-600'>
                <p className='text-neutral-700 font-semibold'>{item.docData.name}</p>
                <p>{item.docData.speciality}</p>
                <p className='text-zinc-700 mt-1 font-medium'> Address:</p>
                <p className='text-xs '>{item.docData.address.line1}</p>
                <p className='text-xs '>{item.docData.address.line2}</p>
                <p className='text-sm mt-1 font-semibold'>Date & Time:<span className='text-sm text-neutral-700 font-medium'>{slotDateFormat(item.slotDate)}</span> {item.slotTime}</p>
              </div>
              <div></div>
              <div className='flex flex-col gap-3 justify-end'>
                {
                  !item.cancelled &&
                  <button className="text-sm text-stone-500 text-center sm:min-w-48 py-2 border rounded-md hover:bg-blue-500 hover:text-white duration-300" n>Pay Online</button>
                }

                {
                  !item.cancelled &&
                  <button onClick={() => cancelAppoint(item._id)} className="text-sm text-stone-500 text-center sm:min-w-48 py-2 border rounded-md hover:bg-red-500 text-center duration-500 ">Cancel appointment</button>
                }
                {
                  item.cancelled &&
                  <button className="text-sm text-red-500 text-center sm:min-w-48 py-2 border rounded">Appointment Cancelled</button>
                }
              </div>
            </div>
          ))
        }

      </div>
    </div>
  )
}

export default MyApointment