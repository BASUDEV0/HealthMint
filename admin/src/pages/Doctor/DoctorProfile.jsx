import React, { useContext, useEffect } from 'react';
import { DoctorContext } from '../../context/DoctorContext';
import { AppContext } from "../../context/AppContext";
import { useState } from 'react';
import { toast } from 'react-toastify';
import axios from 'axios';

const DoctorProfile = () => {
  const { getProfileData, profileData, dToken, setProfileData } = useContext(DoctorContext);
  const [isEdit, setIsEdit] = useState(false);
  const { backendUrl } = useContext(DoctorContext);


  const UpdateProfile = async () => {
    try {
      const { data } = await axios.post(
        backendUrl + "/api/doctor/update-profile",
        {
          fees: profileData.fees,
          address: profileData.address,
          available: profileData.available
        },
        {
          headers: { dtoken: dToken }
        }
      )
      if (data.success) {
        toast.success(data.message)
        setIsEdit(false)
        getProfileData()
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }


  useEffect(() => {
    if (dToken) {
      getProfileData();
    }
  }, [dToken]);

  if (!profileData) return null;

  return (
    <div className="p-6 max-w-4xl  bg-white shadow-md rounded-lg">
      <div className="flex flex-col md:flex-row gap-6">

        {/* Doctor Image */}
        <div className="flex-shrink-0">
          <img
            src={profileData.image || `${backendUrl}/default_profile.png`}
            alt={profileData.name}
            className="w-40 h-40 rounded-full object-cover border-2 border-gray-300"
          />
        </div>

        {/* Doctor Info */}
        <div className="flex-1 flex flex-col justify-between gap-4">

          {/* Name, Degree, Experience */}
          <div>
            <h2 className="text-2xl font-semibold text-gray-800">{profileData.name}</h2>
            <p className="text-gray-600">{profileData.degree} - {profileData.speciality}</p>
            <p className="text-sm text-gray-500 mt-1">Experience: {profileData.experience}</p>
          </div>

          {/* About */}
          <div>
            <h3 className="font-medium text-gray-700">About:</h3>
            <p className="text-gray-600 mt-1">{profileData.about}</p>
          </div>

          {/* Fees */}
          <div className="mt-2">
            <p className="text-gray-700 font-medium">
              Appointment Fee: <span className="text-gray-900">${isEdit ?
                <input className="border-2" type="Number" onChange={(e) => setProfileData(prev => ({ ...prev, fees: e.target.value }))} value={profileData.fees} />
                :
                profileData.fees}</span>
            </p>
          </div>

          {/* Address */}
          <div>
            <h3 className="font-medium text-gray-700">Address:</h3>
            <p className="text-gray-600 mt-1">
              {isEdit ?
                <input type="text" onChange={(e) => setProfileData(prev => ({ ...prev, address: { ...prev.address, line1: e.target.value } }))} value={profileData.address.line1} />
                : profileData.address.line1}
              <br />
              {isEdit ?
                <input type="text" onChange={(e) => setProfileData(prev => ({ ...prev, address: { ...prev.address, line2: e.target.value } }))} value={profileData.address.line2} />
                : profileData.address.line2}
            </p>
          </div>

          {/* Availability */}
          <div className="flex items-center gap-2 mt-2">
            <input
              onChange={() => isEdit && setProfileData(prev => ({ ...prev, available: !prev.available }))}
              type="checkbox"
              checked={profileData.available}
              className="w-5 h-5"
            />
            <label className="text-gray-700">Available</label>
          </div>

          {/* Edit Button */}

          {
            isEdit ? <button onClick={UpdateProfile} className="mt-4 w-max bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
              Save
            </button> : <button onClick={() => setIsEdit(true)} className="mt-4 w-max bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition">
              Edit
            </button>
          }




        </div>
      </div>
    </div>
  );
};

export default DoctorProfile;
