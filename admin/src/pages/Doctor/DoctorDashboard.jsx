import React, { useContext, useEffect } from "react";
import { DoctorContext } from "../../context/DoctorContext";
import { AppContext } from "../../context/AppContext";
import { assets } from "../../assets/assets"; // <-- Make sure you have a placeholder icon

const DoctorDashboard = () => {
  const { dashData, getdashData, dToken } = useContext(DoctorContext);
  const { slotDateFormat } = useContext(AppContext);

  useEffect(() => {
    if (dToken) {
      getdashData();
    }
  }, [dToken]);

  if (!dashData) return null;

  return (
    <div className="p-5 w-full">
      {/* Header */}
      <h1 className="text-2xl font-semibold mb-6">Doctor Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-gray-600 text-sm">Earnings</h2>
          <p className="text-3xl font-bold mt-2">₹{dashData.earnings}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-gray-600 text-sm">Total Appointments</h2>
          <p className="text-3xl font-bold mt-2">{dashData.appointments}</p>
        </div>

        <div className="bg-white p-6 rounded-xl shadow hover:shadow-lg transition">
          <h2 className="text-gray-600 text-sm">Total Patients</h2>
          <p className="text-3xl font-bold mt-2">{dashData.patients}</p>
        </div>
      </div>

      {/* Latest Appointments */}
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Latest Appointments</h2>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="bg-gray-100 text-left">
                <th className="px-4 py-3 font-medium">Patient</th>
                <th className="px-4 py-3 font-medium">Date</th>
                <th className="px-4 py-3 font-medium">Time</th>
                <th className="px-4 py-3 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {dashData.latestAppointments?.map((item, index) => (
                <tr key={index} className="border-b hover:bg-gray-50">
                  {/* Patient Image + Name */}
                  <td className="px-4 py-3 flex items-center gap-3">
                    <img
                      src={item?.userData?.image || assets.profile_icon}
                      alt="patient"
                      className="w-10 h-10 rounded-full object-cover border"
                    />
                    <span>{item?.userData?.name}</span>
                  </td>

                  <td className="px-4 py-3">{slotDateFormat(item.slotDate)}</td>
                  <td className="px-4 py-3">{item.slotTime}</td>
                  <td className="px-4 py-3">
                    {item.isCompleted ? (
                      <span className="text-green-600 font-semibold">Completed</span>
                    ) : item.cancelled ? (
                      <span className="text-red-600 font-semibold">Cancelled</span>
                    ) : (
                      <span className="text-yellow-600 font-semibold">Pending</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {!dashData.latestAppointments?.length && (
            <p className="text-center py-4 text-gray-500">
              No recent appointments
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default DoctorDashboard;
