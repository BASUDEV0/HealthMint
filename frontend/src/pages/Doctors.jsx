import React, { useContext, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext';
import { useState } from 'react';

const Doctors = () => {
  const [filterDoc, setFilterDoc] = useState([]);
  const { speciality } = useParams();
  const [showfilter, setShowFilter] = useState(false)
  const { doctors } = useContext(AppContext);
  const navigate = useNavigate()

  const categories = [
    "General physician",
    "Gynecologist",
    "Dermatologist",
    "Pediatricians",
    "Neurologist",
    "Gastroenterologist"
  ];


  const applyFilter = () => {
    if (speciality) {
      setFilterDoc(doctors.filter(doc => doc.speciality === speciality))
    } else {
      setFilterDoc(doctors)
    }
  }

  useEffect(() => {
    applyFilter()
  }, [doctors, speciality])

  return (
    <div>
      <p className='text-gray-600'>Browse through the doctors specialist.</p>
      <div className={`flex flex-col sm:flex-row items-start gap-5 mt-5 `}>
        <button onClick={() => setShowFilter(prev => !prev)} className={`py-1 px-3 border rounded text-sm transition-all sm:hidden ${showfilter ? "bg-blue-600 text-white" : ""}`}>Filters</button>
        <div className={` flex flex-col gap-4 text-sm text-gray-600    ${showfilter ? "flex" : "hidden sm:flex"}`}>
          {categories.map((cat, index) => (
            <p
              key={index}
              onClick={() =>
                speciality === cat ? navigate("/doctors") : navigate(`/doctors/${cat}`)
              }
              className={`w-[94vw] sm:w-auto pl-3 py-1.5 pr-16 border border-gray-300
          rounded transition-all cursor-pointer 
          ${speciality === cat ? "bg-blue-100 border-blue-400" : ""}`}
            >
              {cat}
            </p>
          ))}


        </div>
        <div className=' gap-4 w-full grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-y-6'>
          {filterDoc.map((item, index) => {
            return <div key={index}
              onClick={() => navigate(`/appointment/${item._id}`)}
              className='border border-blue-200 rounded-xl overflow-hidden cursor-pointer hover:translate-y-[-10px] transition-all duration-500'>
              <img src={item.image} alt="" className='bg-blue-50 ' />
              <div className='p-4'>
                <div className='flex items-center gap-2 text-sm text-center text-green-500'>
                  <p className='w-2 h-2 bg-green-400 rounded-full'></p><p>Available</p>
                </div>
                <p className='text-gray-800 text-lg font-medium'>{item.name}</p>
                <p className='text-gray-700 text-sm'>{item.speciality}</p>
              </div>

            </div>
          })}
        </div>
      </div>
    </div>

  )
}

export default Doctors