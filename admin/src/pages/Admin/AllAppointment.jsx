import React, { useContext, useEffect } from "react";
import { AdminContext } from "../../context/AdminContext";
import { AppContext } from "../../context/AppContext";
import { XCircle } from "lucide-react";

const AllAppointment = () => {
  const { getAllAppointments, appointments, Token, cancelAppointment } = useContext(AdminContext);
  const { calculateAge, slotDateFormat } = useContext(AppContext);



  useEffect(() => {
    if (Token) getAllAppointments();
  }, [Token]);

  return (
    <div className="px-2 py-4">
      <h2 className="text-2xl font-semibold mb-4 text-gray-800">
        All Appointments
      </h2>

      {/* DESKTOP HEADER */}
      <div className="hidden md:grid grid-cols-7 gap-3 p-3 bg-gray-100 rounded-md text-sm font-semibold border">
        <p>#</p>
        <p>Patient</p>
        <p>Age</p>
        <p>Date & Time</p>
        <p>Doctor</p>
        <p>Fees</p>
        <p>Action</p>
      </div>

      {/* DATA */}
      <div className="mt-3 space-y-3">
        {appointments.length === 0 ? (
          <p className="text-gray-500 mt-3">No Appointments Found</p>
        ) : (
          appointments.map((item, index) => (
            <div
              key={index}
              className="
                bg-white border rounded-md shadow-sm hover:shadow transition p-3 
                grid grid-cols-1 md:grid-cols-7 md:gap-3
              "
            >
              {/* Index */}
              <p className="font-medium text-gray-700 hidden md:block">
                {index + 1}
              </p>

              {/* Patient */}
              <div className="flex items-center gap-3">
                <img
                  src={item.userData?.image}
                  className="w-12 h-12 rounded-full object-cover border"
                  alt="patient"
                />
                <div>
                  <p className="font-semibold">{item.userData?.name}</p>
                  <p className="text-sm text-gray-500 sm:hidden">
                    Age: {calculateAge(item.userData?.dob)} yrs
                  </p>
                </div>
              </div>

              {/* Age (desktop only) */}
              <p className="hidden md:block text-gray-700">
                {calculateAge(item.userData?.dob)} yrs
              </p>

              {/* Date and Time */}
              <div>
                <p className="font-medium">{slotDateFormat(item.slotDate)}</p>
                <p className="text-gray-500 text-sm">{item.slotTime}</p>
              </div>

              {/* Doctor */}
              <div className="flex items-center gap-2">
                <img
                  src={item.docData?.image}
                  className="w-10 h-10 rounded-full border object-cover"
                  alt="doctor"
                />
                <p>{item.docData?.name}</p>
              </div>

              {/* Fees */}
              <p className="font-semibold text-green-600">₹{item.amount}</p>

              {/* Action */}
              {
                item.cancelled ? <p> Cancelled</p> : <XCircle onClick={() => cancelAppointment(item._id)}
                  size={28}
                  className="text-red-500 cursor-pointer hover:text-red-600"
                />
              }


            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AllAppointment;
