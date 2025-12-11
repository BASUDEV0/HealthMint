import React, { useContext, useEffect, useState } from 'react'
import { AppContext } from '../context/AppContext'
import { useNavigate } from 'react-router-dom'

const RelatedDoctors = ({ docId, speciality }) => {
    const { doctors } = useContext(AppContext)
    const [relDoc, setRelDoc] = useState([])
    const navigate = useNavigate();

    useEffect(() => {
        if (doctors.length > 0 && speciality) {
            const doctorsData = doctors.filter((doc) => doc.speciality === speciality && doc._id !== docId)
            setRelDoc(doctorsData)
        }
    }, [doctors, speciality, docId])
    return (
        <div className='flex flex-col items-center gap-4 my-16 text-gray-700 md:mx-10 '>
            <h1 className='text-3xl font-medium'>Related Doctors to Book</h1>
            <p className='text-sm sm:w-1/3 text-center '>Simply browse through our extensive list of trusted doctors.</p>
            <div className='w-full grid grid-cols-2 md:grid-cols-4   lg:grid-cols-5 gap-4 pt-5 gap-y-6 px-3 sm:px-0'>
                {relDoc.slice(0, 5).map((item, index) => {
                    return <div key={index}
                        onClick={() => { navigate(`/appointment/${item._id}`); scrollTo(0, 0) }}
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
            <button
                onClick={() => { navigate("/doctors"); scrollTo(0, 0) }}
                className='bg-purple-400 text-gray-600 px-12 py-3 rounded-full mt-10'>more</button>
        </div>
    )
}

export default RelatedDoctors