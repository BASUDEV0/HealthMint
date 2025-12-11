

import { useState, createContext, useEffect } from "react";
import axios from "axios";
import { toast } from "react-toastify";

export const DoctorContext = createContext();

const DoctorContextProvider = ({ children }) => {
    const [appointments, setAppointments] = useState([]);
    const [dashData, setDashData] = useState(false)
    const [profileData, setProfileData] = useState(false)
    const [dToken, setDToken] = useState(localStorage.getItem("dToken") || "");
    const backendUrl = import.meta.env.VITE_BACKEND_URL;

    // Function to fetch doctor's appointments
    const getAppointments = async () => {
        if (!dToken) return; // Don't call API if token is missing
        try {
            const { data } = await axios.get(`${backendUrl}/api/doctor/appointments`, {
                headers: { dtoken: dToken }
            });
            if (data.success) {
                setAppointments(data.appointments.reverse());
                console.log("Appointments:", data.appointments);
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    };

    // function for completeAppointment 
    const completeAppointment = async (appointmentId) => {
        try {
            const { data } = await axios.post(backendUrl + "/api/doctor/complete-appointment", { appointmentId }, {
                headers: {
                    dtoken: dToken
                }
            })
            if (data.success) {
                toast.success(data.message)

                getAppointments()
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    }
    // function for cancellation appointment
    const cancelAppointment = async (appointmentId) => {
        try {
            const { data } = await axios.post(backendUrl + "/api/doctor/cancel-appointment", { appointmentId }, {
                headers: {
                    dtoken: dToken
                }
            })
            if (data.success) {
                toast.success(data.message)
                getAppointments()
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    }

    // fun for get dashboard data 
    const getdashData = async () => {
        try {
            const { data } = await axios.get(backendUrl + "/api/doctor/dashboard", {
                headers: {
                    dtoken: dToken
                }
            })
            if (data.success) {
                setDashData(data.dashData)
                console.log(data.dashData)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    }

    // fun for get doc profile
    const getProfileData = async () => {
        try {
            const { data } = await axios.get(backendUrl + "/api/doctor/profile", {
                headers: {
                    dtoken: dToken
                }
            })
            if (data.success) {
                setProfileData(data.profileData)
                console.log(data.profileData)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.response?.data?.message || error.message);
        }
    }



    // Automatically fetch appointments when token changes
    useEffect(() => {
        if (dToken) {
            getAppointments();
        }
    }, [dToken]);

    const value = {
        dToken,
        setDToken,
        backendUrl,
        appointments,
        setAppointments,
        getAppointments,
        cancelAppointment,
        completeAppointment,
        getdashData,
        dashData,
        setDashData,
        setProfileData,
        profileData,
        getProfileData
    };

    return (
        <DoctorContext.Provider value={value}>
            {children}
        </DoctorContext.Provider>
    );
};

export default DoctorContextProvider;
