import React, { useContext, useEffect } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets";

const DoctorAppointments = () => {
  const { appointments, getAppointments, dToken, cancelAppointment, completeAppointment } = useContext(DoctorContext);
  const { calculateAge, slotDateFormat } = useContext(AppContext);

  useEffect(() => {
    if (dToken) {
      getAppointments();
    }
  }, [dToken]);

  return (
    <div className="w-full max-w-6xl mx-auto my-5">
      <p className="text-xl font-semibold mb-4">All Appointments</p>

      {/* Desktop Table */}
      <div className="hidden md:block bg-white border rounded shadow overflow-x-auto">
        {/* Table Header */}
        <div className="grid grid-cols-[0.5fr_2fr_1fr_1fr_3fr_1fr_1fr] gap-2 py-3 px-6 border-b bg-gray-100 font-semibold text-gray-700">
          <p>#</p>
          <p>Patient</p>
          <p>Payment</p>
          <p>Age</p>
          <p>Date & Time</p>
          <p>Fees</p>
          <p>Actions</p>
        </div>

        {/* Table Rows */}
        {appointments.length === 0 ? (
          <p className="text-center py-10 text-gray-500">No appointments yet.</p>
        ) : (
          appointments.map((item, index) => (
            <div
              key={item._id}
              className="grid grid-cols-[0.5fr_2fr_1fr_1fr_3fr_1fr_1fr] gap-2 py-3 px-6 border-b items-center hover:bg-gray-50 transition-colors"
            >
              <p className="text-gray-600">{index + 1}</p>
              <div className="flex items-center gap-2">
                <img
                  src={item.userData?.image || assets.default_user}
                  alt={item.userData?.name || "Patient"}
                  className="w-8 h-8 rounded-full object-cover"
                />
                <p className="text-gray-700">{item.userData?.name || "N/A"}</p>
              </div>
              <p className="text-gray-600">{item.payment ? "Online" : "Cash"}</p>
              <p className="text-gray-600">{calculateAge(item.userData?.dob) || "-"}</p>
              <p className="text-gray-700">
                {slotDateFormat(item.slotDate)}, {item.slotTime}
              </p>
              <p className="text-gray-700 font-medium">₹{item.amount}</p>
              {
                item.cancelled ? <p className="text-rose-500 text-xs font-medium">Cancelled</p> :
                  item.isCompleted ? <p className="text-green-400 text-xs font-medium">Completed</p> :
                    <div className="flex gap-3">
                      <img
                        src={assets.cancel_icon}
                        alt="Cancel"
                        onClick={() => cancelAppointment(item._id)}
                        className="w-8 h-8 cursor-pointer hover:scale-110 transition-transform"
                      />
                      <img
                        src={assets.tick_icon}
                        onClick={() => completeAppointment(item._id)}
                        alt="Complete"
                        className="w-8 h-8 cursor-pointer hover:scale-110 transition-transform"
                      />
                    </div>
              }

            </div>
          ))
        )}
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {appointments.length === 0 ? (
          <p className="text-center py-10 text-gray-500">No appointments yet.</p>
        ) : (
          appointments.map((item, index) => (
            <div
              key={item._id}
              className="bg-white border rounded shadow p-4 flex flex-col gap-2"
            >
              <div className="flex justify-between items-center">
                <p className="font-semibold">{index + 1}. {item.userData?.name || "N/A"}</p>
                <p className="text-gray-600">{calculateAge(item.userData?.dob) || "-"}</p>
              </div>
              <div className="flex items-center gap-2">
                <img
                  src={item.userData?.image || assets.default_user}
                  alt={item.userData?.name || "Patient"}
                  className="w-10 h-10 rounded-full object-cover"
                />
                <div className="flex flex-col">
                  <p className="text-gray-600">{item.payment ? "Online" : "Cash"}</p>
                  <p className="text-gray-700">
                    {slotDateFormat(item.slotDate)}, {item.slotTime}
                  </p>
                </div>
              </div>
              <div className="flex justify-between items-center mt-2">
                <p className="text-gray-700 font-medium">₹{item.amount}</p>
                <div className="flex gap-3">
                  <img
                    src={assets.cancel_icon}
                    onClick={() => cancelAppointment(item._id)}
                    alt="Cancel"
                    className="w-8 h-8 cursor-pointer hover:scale-110 transition-transform"
                  />
                  <img
                    src={assets.tick_icon}
                    onClick={() => completeAppointment(item._id)}
                    alt="Complete"
                    className="w-8 h-8 cursor-pointer hover:scale-110 transition-transform"
                  />
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default DoctorAppointments;
