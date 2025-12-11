import { createContext, useState } from "react";
import axios from "axios"
import { toast } from "react-toastify";
import { useEffect } from "react";
export const AdminContext = createContext();

const AdminContextProvider = (props) => {
    const [Token, setToken] = useState(localStorage.getItem("token") ? localStorage.getItem("token") : "")
    const [appointments, setAppointments] = useState([])
    const [doctors, setDoctors] = useState([]);
    const [dashData, setDashData] = useState(false)

    const backendUrl = import.meta.env.VITE_BACKEND_URL;


    // get all doctor data from backend
    const getAllDoctors = async () => {
        try {
            const { data } = await axios.post(backendUrl + "/api/admin/all-doctors", {}, {
                headers: {
                    Authorization: `Bearer ${Token}`
                }
            })
            if (data.success) {
                setDoctors(data.doctors)
                console.log(data.doctors)
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            toast.error(error.message)
        }
    }

    //  function for change availablity  
    const changeAvailablity = async (docId) => {
        try {
            const { data } = await axios.post(backendUrl + "/api/admin/change-availablity", { docId }, {
                headers: {
                    Authorization: `Bearer ${Token}`
                }
            })
            if (data.success) {
                getAllDoctors()
                toast.success(data.message)
            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }


    const getAllAppointments = async () => {
        try {
            const { data } = await axios.get(backendUrl + "/api/admin/appointments", {
                headers: {
                    Authorization: `Bearer ${Token}`
                }
            })
            if (data.success) {
                setAppointments(data.appointments)

            } else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }


    const cancelAppointment = async (appointmentId) => {
        try {
            const { data } = await axios.post(backendUrl + "/api/admin/cancel-appoinment", { appointmentId }, {
                headers: {
                    Authorization: `Bearer ${Token}`
                }
            })
            if (data.success) {
                toast.success(data.message)
                getAllAppointments()
            } else {
                toast.error(data.message)
            }

        } catch (error) {
            toast.error(error.message)
        }
    }


    const DashboardData = async () => {
        try {
            const { data } = await axios.get(backendUrl + "/api/admin/dashboard", {
                headers: {
                    Authorization: `Bearer ${Token}`
                }
            })
            if (data.success) {
                setDashData(data.dashData)
                console.log(data.dashData)
            }
            else {
                toast.error(data.message)
            }
        } catch (error) {
            toast.error(error.message)
        }
    }
    const value = {
        Token, setToken, backendUrl, doctors, setDoctors, getAllDoctors, changeAvailablity, setAppointments, appointments, getAllAppointments, cancelAppointment, dashData, setDashData, DashboardData
    }
    return (
        <AdminContext.Provider value={value}>
            {props.children}
        </AdminContext.Provider>
    )
}

export default AdminContextProvider;