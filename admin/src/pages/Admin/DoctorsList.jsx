import React, { useContext, useEffect } from 'react'
import { AdminContext } from '../../context/AdminContext'

const DoctorsList = () => {
  const { doctors, Token, getAllDoctors, changeAvailablity } = useContext(AdminContext)

  useEffect(() => {
    getAllDoctors()
  }, [Token])

  return (
    <div className="m-5 max-h-[90vh] overflow-y-scroll">
      <h1 className="text-2xl font-semibold mb-5">All Doctors</h1>

      <div className="w-full flex flex-wrap gap-6">
        {doctors.map((item, index) => (
          <div
            key={index}
            className="group border border-gray-200 rounded-xl w-56 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden bg-white cursor-pointer"
          >

            {/* Doctor Image */}
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-40 object-cover bg-indigo-50 transition-all duration-300 group-hover:brightness-75"
            />

            {/* Content */}
            <div className="p-3">
              <p className="text-lg font-medium text-gray-800 group-hover:text-indigo-600 transition-all">
                {item.name}
              </p>
              <p className="text-sm text-gray-500">{item.speciality}</p>

              {/* Availability Section */}
              <div className="flex items-center gap-2 mt-3">
                <input
                  onChange={() => changeAvailablity(item._id)}
                  type="checkbox"
                  checked={item.available}
                  readOnly
                  className="w-4 h-4 accent-indigo-600"
                />
                <p className="text-sm text-gray-700">Available</p>
              </div>
            </div>

          </div>
        ))}
      </div>
    </div>
  )
}

export default DoctorsList
