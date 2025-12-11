import React, { useContext, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { AppContext } from '../context/AppContext';
import { assets } from '../assets/assets';
import RelatedDoctors from '../components/RelatedDoctors';
import { toast } from 'react-toastify';
import axios from "axios"
const Appointment = () => {
  const { docId } = useParams();
  const navigate = useNavigate()
  const { doctors, currencySymbol, backendUrl, token, getDoctorsData } = useContext(AppContext);

  const daysOfWeek = [
    "SUNDAY", "MONDAY", "TUESDAY",
    "WEDNESDAY", "THURSDAY", "FRIDAY", "SATURDAY"
  ];

  const [docInfo, setDocInfo] = useState(null);
  const [docSlots, setDocSlots] = useState([]);
  const [slotIndex, setSlotIndex] = useState(0);
  const [slotTime, setSlotTime] = useState("");

  // ✅ FIXED getAvailableSlots
  const getAvailableSlots = () => {
    let today = new Date();
    let weekSlots = [];

    for (let i = 0; i < 7; i++) {
      let currentDate = new Date(today);
      currentDate.setDate(today.getDate() + i);

      let endTime = new Date(today);
      endTime.setDate(today.getDate() + i);
      endTime.setHours(21, 0, 0, 0);

      if (today.getDate() === currentDate.getDate()) {
        currentDate.setHours(
          currentDate.getHours() > 10 ? currentDate.getHours() + 1 : 10
        );
        currentDate.setMinutes(
          currentDate.getMinutes() > 30 ? 30 : 0
        );
      } else {
        currentDate.setHours(10);
        currentDate.setMinutes(0);
      }

      let timeSlots = [];
      while (currentDate < endTime) {
        let formattedTime = currentDate.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit"
        });

        let day = currentDate.getDate();
        let month = currentDate.getMonth() + 1;
        let year = currentDate.getFullYear()


        const slotDate = day + "_" + month + "_" + year;
        const slotTime = formattedTime;

        const isSlotAvailable = docInfo.slots_booked[slotDate] && docInfo.slots_booked[slotDate].includes(slotTime) ? false : true

        if (isSlotAvailable) {
          // add to slot to array
          timeSlots.push({
            datetime: new Date(currentDate),
            time: formattedTime
          });
        }


        currentDate.setMinutes(currentDate.getMinutes() + 30);
      }

      weekSlots.push(timeSlots);
    }

    setDocSlots(weekSlots); // 👉 SET ONLY ONCE (Fix for missing first day)
  };

  // Load doctor info
  const fetchDocInfo = () => {
    const foundDoc = doctors.find(doc => doc._id === docId);
    setDocInfo(foundDoc);
  };


  // slot book fun

  const bookAppointment = async () => {
    if (!token) {
      toast.warn("log in first to book appointment")
      return navigate("/login")
    }
    try {
      const date = docSlots[slotIndex][0].datetime

      let day = date.getDate();
      let month = date.getMonth() + 1;
      let year = date.getFullYear();

      const slotDate = day + "_" + month + "_" + year;

      const { data } = await axios.post(backendUrl + "/api/user/book-appointment", {
        docId, slotDate, slotTime
      }, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      })
      if (data.success) {
        // console.log("Data", data)
        toast.success(data.message)
        getDoctorsData()
        navigate("/my-appointment")
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }

  useEffect(() => {
    fetchDocInfo();
  }, [docId, doctors]);

  // Generate slots only after docInfo is loaded
  useEffect(() => {
    if (docInfo) getAvailableSlots();
  }, [docInfo]);

  return docInfo && (
    <div>

      {/* Doctor Details */}
      <div className='flex flex-col gap-4 sm:flex-row'>
        <div>
          <img src={docInfo.image} alt="" className='bg-blue-500 w-full sm:max-w-72 rounded-lg' />
        </div>

        <div className='flex-1 border border-gray-400 px-8 py-7 bg-white mx-2 sm:mx-0 mt-[-80px] sm:mt-0 rounded-md '>
          <p className='flex items-center gap-2 text-2xl font-medium text-gray-900'>
            {docInfo.name}
            <img className="w-5" src={assets.verified_icon} alt="" />
          </p>

          <div className='flex items-center gap-2 text-sm mt-1 text-gray-600'>
            <p>{docInfo.degree} - {docInfo.speciality}</p>
            <button className='py-0.5 px-2 border text-xs rounded-full'>{docInfo.experience}</button>
          </div>

          <div>
            <p className='flex items-center gap-1 text-sm font-medium text-gray-900 mt-3'>
              About <img src={assets.info_icon} alt="" />
            </p>
            <p className='text-sm text-gray-600 max-w-[700px] mt-1'>{docInfo.about}</p>
          </div>

          <p className='text-gray-500 font-medium mt-4'>
            Appointment Fee: <span className='text-gray-600'>{currencySymbol}{docInfo.fees}</span>
          </p>
        </div>
      </div>

      {/* Booking Slots */}
      <div className='sm:ml-72 sm:pl-4 mt-4 font-medium text-gray-700'>
        <p>Booking slots</p>

        {/* Date Selector */}
        <div className="flex gap-4 items-center w-full overflow-x-auto mt-4 py-2 scrollbar-none">
          {docSlots.length > 0 && docSlots.map((item, index) => {
            if (!item || item.length === 0) return null;
            return (
              <div
                key={index}
                onClick={() => setSlotIndex(index)}
                className={`
                  text-center px-4 py-5 min-w-[70px] rounded-2xl cursor-pointer transition-all
                  ${slotIndex === index
                    ? "bg-purple-500 text-white shadow-md scale-105"
                    : "border border-gray-300 text-gray-700 hover:bg-gray-100"}
                `}
              >
                <p className="font-medium text-sm">
                  {daysOfWeek[item[0].datetime.getDay()]}
                </p>
                <p className="font-bold text-lg">
                  {item[0].datetime.getDate()}
                </p>
              </div>
            );
          })}
        </div>

        {/* Time Slots */}
        <div className='flex items-center gap-3 w-full overflow-x-scroll mt-4'>
          {docSlots.length > 0 &&
            docSlots[slotIndex]?.map((item, idx) => (
              <p
                key={idx}
                onClick={() => setSlotTime(item.time)}
                className={`
                  text-sm font-light flex-shrink-0 px-5 py-2 rounded-full cursor-pointer
                  ${item.time === slotTime
                    ? "bg-blue-400 text-white"
                    : "text-gray-400 border border-gray-300"}
                `}
              >
                {item.time.toLowerCase()}
              </p>
            ))
          }
        </div>

        <button onClick={bookAppointment} className='bg-blue-600 text-white text-sm font-light px-14 py-4 rounded-full my-6'>
          Book an appointment
        </button>
      </div>
      {/*  listing related doctors */}
      <RelatedDoctors docId={docId} speciality={docInfo.speciality} />
    </div>
  );
};

export default Appointment;
