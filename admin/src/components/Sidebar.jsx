import React, { useContext, useState } from 'react';
import { AdminContext } from '../context/AdminContext';
import { DoctorContext } from '../context/DoctorContext';
import { NavLink } from 'react-router-dom';
import { assets } from '../assets/assets';

const menuItems = [
    { path: "/admin-dashboard", label: "Dashboard", icon: assets.home_icon },
    { path: "/all-appointment", label: "Appointment", icon: assets.appointment_icon },
    { path: "/add-doctor", label: "Add Doctor", icon: assets.add_icon },
    { path: "/doctor-list", label: "Doctors List", icon: assets.people_icon },
];

const docmenuItems = [
    { path: "/doctor-dashboard", label: "Dashboard", icon: assets.home_icon },
    { path: "/doctor-appointments", label: "Appointments", icon: assets.appointment_icon },
    { path: "/doctor-profile", label: "Profile", icon: assets.add_icon },
];

const Sidebar = () => {
    const { Token } = useContext(AdminContext);
    const { dToken } = useContext(DoctorContext);
    const [open, setOpen] = useState(false);

    const isAdmin = !!Token;
    const items = isAdmin ? menuItems : docmenuItems;

    if (!Token && !dToken) return null;

    return (
        <>
            {/* Mobile Toggle Button */}
            <button
                className="md:hidden fixed top-4 left-4 bg-blue-700 text-white p-2 rounded-lg z-50 shadow-lg"
                onClick={() => setOpen(!open)}
            >
                {open ? "✖" : "☰"}
            </button>

            {/* Sidebar */}
            <div
                className={`fixed md:static top-0 left-0 h-screen w-64 bg-white shadow-lg p-5 font-semibold
                transition-transform duration-300 z-40
                ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
            >
                <h2 className="text-xl font-semibold mb-6 tracking-wide">
                    {isAdmin ? "Admin Panel" : "Doctor Panel"}
                </h2>

                <ul className="space-y-1">
                    {items.map((item) => (
                        <NavLink
                            key={item.path}
                            to={item.path}
                            onClick={() => setOpen(false)}
                            className={({ isActive }) =>
                                `flex items-center gap-4 px-4 py-3 rounded-lg text-sm transition-all duration-200 cursor-pointer
                                ${isActive
                                    ? "bg-blue-700 text-white shadow-md"
                                    : "hover:bg-blue-700/20"
                                }`
                            }
                        >
                            <img src={item.icon} alt={item.label} className="w-5 opacity-90" />
                            <span className=" md:block">{item.label}</span>
                        </NavLink>
                    ))}
                </ul>
            </div>

            {/* Overlay when sidebar open in mobile */}
            {open && (
                <div
                    className="fixed inset-0 bg-black/40 md:hidden z-30"
                    onClick={() => setOpen(false)}
                ></div>
            )}
        </>
    );
};

export default Sidebar;
