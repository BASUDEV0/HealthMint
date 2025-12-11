
import React, { useState } from "react";
import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import { toast } from "react-toastify";
import { assets } from "../assets/assets";
import axios from "axios";
const MyProfile = () => {
  const [image, setImage] = useState(false)
  const { userData, setUserData, token, backendUrl, loadUserProfileData } = useContext(AppContext)
  const [isEdit, setIsEdit] = useState(true);


  // function for update the profile data 
  const updateUserProfileData = async () => {
    try {
      const formData = new FormData();
      formData.append("name", userData.name)
      formData.append("phone", userData.phone)
      formData.append("dob", userData.dob)
      formData.append("gender", userData.gender)
      formData.append("address", JSON.stringify(userData.address))

      image && formData.append("image", image)

      const { data } = await axios.post(backendUrl + "/api/user/update-profile", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
           "Content-Type": "multipart/form-data"
        }
      })
      if (data.success) {
        toast.success(data.message)
        loadUserProfileData()
        setIsEdit(false)
        setImage(false)
      } else {
        toast.error(data.message)
      }
    } catch (error) {
      toast.error(error.message)
    }
  }



  return userData && (
    <div className="max-w-4xl mx-auto p-6">
      {/* Heading */}
      <h1 className="text-3xl font-semibold text-gray-800 mb-6">
        My Profile
      </h1>

      <div className="bg-white rounded-2xl shadow-xl p-8 space-y-8 border border-gray-100">

        {/* Profile Picture + Name */}
        <div className="flex flex-col items-center">
          {
            isEdit ?
              <label htmlFor="image">
                <div className="inline-block relative cursor-pointer">
                  <img src={image ? URL.createObjectURL(image) : userData.image} alt="" className="w-36 rounded opacity-75" />
                  <img src={image ? "" : assets.upload_icon} alt="" className="w-10 absolute bottom-12 right-12" />
                </div>
                <input onChange={(e) => setImage(e.target.files[0])} type="file" id="image" hidden />
              </label>
              : <img
                src={userData.image}
                alt=""
                className="w-32 h-32 rounded-full object-cover shadow-md border-4 border-white"
              />
          }


          {isEdit ? (
            <input
              type="text"
              value={userData.name}
              onChange={(e) =>
                setUserData((prev) => ({ ...prev, name: e.target.value }))
              }
              className="mt-4 border p-2 rounded-xl w-full max-w-xs text-center 
              focus:ring-2 focus:ring-teal-400 outline-none text-lg"
            />
          ) : (
            <p className="mt-4 text-2xl font-semibold text-gray-800">
              {userData.name}
            </p>
          )}
        </div>

        {/* Divider */}
        <div className="border-b border-gray-200"></div>

        {/* Contact Information */}
        <div>
          <h2 className="text-xl font-semibold text-gray-700 mb-3">
            Contact Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            {/* Email */}
            <div>
              <p className="text-gray-500 font-medium">Email</p>
              <p className="text-gray-800 text-lg">{userData.email}</p>
            </div>

            {/* Phone */}
            <div>
              <p className="text-gray-500 font-medium">Phone</p>
              {isEdit ? (
                <input
                  type="text"
                  value={userData.phone}
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, phone: e.target.value }))
                  }
                  className="border p-2 rounded-xl w-full focus:ring-2 focus:ring-teal-400 outline-none"
                />
              ) : (
                <p className="text-gray-800 text-lg">{userData.phone}</p>
              )}
            </div>

            {/* Address */}
            <div className="sm:col-span-2">
              <p className="text-gray-500 font-medium">Address</p>

              {isEdit ? (
                <div className="space-y-2">
                  <input
                    type="text"
                    value={userData.address.line1}
                    onChange={(e) =>
                      setUserData((prev) => ({
                        ...prev,
                        address: { ...prev.address, line1: e.target.value },
                      }))
                    }
                    className="border p-2 rounded-xl w-full focus:ring-2 focus:ring-teal-400 outline-none"
                  />
                  <input
                    type="text"
                    value={userData.address.line2}
                    onChange={(e) =>
                      setUserData((prev) => ({
                        ...prev,
                        address: { ...prev.address, line2: e.target.value },
                      }))
                    }
                    className="border p-2 rounded-xl w-full focus:ring-2 focus:ring-teal-400 outline-none"
                  />
                </div>
              ) : (
                <p className="text-gray-800 text-lg leading-relaxed">
                  {userData.address.line1}
                  <br />
                  {userData.address.line2}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-b border-gray-200"></div>

        {/* Basic Info */}
        <div>
          <h2 className="text-xl font-semibold text-gray-700 mb-3">
            Basic Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">

            {/* Gender */}
            <div>
              <p className="text-gray-500 font-medium">Gender</p>

              {isEdit ? (
                <select
                  value={userData.gender}
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, gender: e.target.value }))
                  }
                  className="border p-2 rounded-xl w-full focus:ring-2 focus:ring-teal-400 outline-none"
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                </select>
              ) : (
                <p className="text-gray-800 text-lg">{userData.gender}</p>
              )}
            </div>

            {/* DOB */}
            <div>
              <p className="text-gray-500 font-medium">Birthday</p>

              {isEdit ? (
                <input
                  type="date"
                  value={userData.dob}
                  onChange={(e) =>
                    setUserData((prev) => ({ ...prev, dob: e.target.value }))
                  }
                  className="border p-2 rounded-xl w-full focus:ring-2 focus:ring-teal-400 outline-none"
                />
              ) : (
                <p className="text-gray-800 text-lg">{userData.dob}</p>
              )}
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="text-center pt-4">
          {isEdit ? (
            <button
              onClick={updateUserProfileData}
              className="bg-blue-600 text-white px-8 py-3 rounded-xl text-lg font-medium
              hover:bg-blue-700 transition shadow-md"
            >
              Save Information
            </button>
          ) : (
            <button
              onClick={() => setIsEdit(true)}
              className="bg-blue-700 text-white px-8 py-3 rounded-xl text-lg font-medium
              hover:bg-blue-800 transition shadow-md"
            >
              Edit
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default MyProfile;
