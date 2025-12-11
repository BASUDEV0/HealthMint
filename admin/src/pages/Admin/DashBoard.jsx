import React, { useEffect } from 'react'
import { useContext } from 'react'
import { AdminContext } from '../../context/AdminContext'
import { assets } from '../../assets/assets'
import { XCircle } from 'lucide-react'
import { AppContext } from '../../context/AppContext'

const DashBoard = () => {
  const { DashboardData, Token, dashData, cancelAppointment } = useContext(AdminContext)
  const { slotDateFormat } = useContext(AppContext)
  useEffect(() => {
    if (Token) {
      DashboardData()
    }
  }, [Token])
  return dashData && (
    <div className='m-5'>
      <div className='flex flex-wrap gap-3'>
        <div className='flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all duration-300'>
          <img src={assets.doctor_icon} alt="" className='w-14' />
          <div>
            <p className='text-xl font-semibold text-gray-600'>{dashData.doctors}</p>
            <p className='text-gray-400'>Doctors</p>
          </div>
        </div>
        <div className='flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all duration-300'>
          <img src={assets.appointments_icon} alt="" className='w-14' />
          <div>
            <p className='text-xl font-semibold text-gray-600'>{dashData.appointments}</p>
            <p className='text-gray-400'>Appointments</p>
          </div>
        </div>
        <div className='flex items-center gap-2 bg-white p-4 min-w-52 rounded border-2 border-gray-100 cursor-pointer hover:scale-105 transition-all duration-300'>
          <img src={assets.patients_icon} alt="" className='w-14' />
          <div>
            <p className='text-xl font-semibold text-gray-600'>{dashData.patients}</p>
            <p className='text-gray-400'>Patient</p>
          </div>
        </div>
      </div>

      <div className='bg-white'>
        <div className='flex items-center gap-2.5 px-4 py-4 mt-10 rounded-t border '>
          <img src={assets.list_icon} alt="" />
          <p className='font-semibold'>Latest Booking</p>
        </div>
        <div className="pt-4 border border-t-0 divide-y">
          {dashData.latestAppointments.map((item, index) => (
            <div
              key={index}
              className="flex items-center justify-between px-4 py-4 hover:bg-gray-50 transition-all"
            >
              {/* Left: Doctor Info */}
              <div className="flex items-center gap-4">
                <img
                  src={item.docData.image}
                  alt=""
                  className="w-12 h-12 rounded-full object-cover border"
                />

                <div>
                  <p className="font-semibold text-gray-700">{item.docData.name}</p>
                  <p className="text-sm text-gray-500">{slotDateFormat(item.slotDate)}</p>
                </div>
              </div>

              {/* Right: Status / Action */}
              <div>
                {item.cancelled ? (
                  <p className="text-red-600 font-semibold">Cancelled</p>
                ) : (
                  <XCircle
                    onClick={() => cancelAppointment(item._id)}
                    size={28}
                    className="text-red-500 cursor-pointer hover:text-red-600"
                  />
                )}
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  )
}

export default DashBoard