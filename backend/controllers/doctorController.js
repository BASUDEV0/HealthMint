import doctorModel from "../models/doctor.model.js";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import mongoose from "mongoose";
import appointmentModel from "../models/appointmentModel.js";
const changeAvailablity = async (req, res) => {
    try {
        const { docId } = req.body;

        const docData = await doctorModel.findById(docId);
        if (!docData) {
            return res.json({ success: false, message: "Doctor not found" });
        }

        const updatedDoc = await doctorModel.findByIdAndUpdate(
            docId,
            { available: !docData.available },
            { new: true }
        );

        return res.json({
            success: true,
            message: "Availability changed",
            doctor: updatedDoc
        });

    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
};



const doctorList = async (req, res) => {
    try {
        const doctors = await doctorModel.find({}).select(["-password -email"])
        res.json({ success: true, doctors })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


// api for the doctor login

const loginDoctor = async (req, res) => {
    try {
        const { email, password } = req.body;
        const doctor = await doctorModel.findOne({ email })
        if (!doctor) {
            return res.json({ success: false, message: "invalid credentials" })
        }
        const isMatch = await bcrypt.compare(password, doctor.password)
        if (isMatch) {
            const dToken = jwt.sign({ id: doctor._id }, process.env.JWT_SECRET)
            res.json({ success: true, dToken })
        } else {
            res.json({ success: false, message: "invalid credentials" })
        }
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


// api to get doctor appointments for doctor panel
const appointmentDoctor = async (req, res) => {
    try {
        const docId = req.docId; // get docId from middleware
        console.log("Doctor ID from middleware:", req.docId)

        if (!docId) {
            return res.status(400).json({ success: false, message: "Doctor ID missing" });
        }

        const appointments = await appointmentModel.find({ docId: docId });


        res.json({ success: true, appointments });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

// api for mark appointment complated for doctor pannel

const appointmentComplete = async (req, res) => {
    try {
        const docId = req.docId;
        const { appointmentId } = req.body;
        const appointmentData = await appointmentModel.findById(appointmentId)
        if (appointmentData && appointmentData.docId === docId) {
            await appointmentModel.findByIdAndUpdate(appointmentId, { isCompleted: true })
            res.json({ success: true, message: "appointment completed" });
        } else {
            res.json({ success: false, message: "Mark failed" });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

// api for cancel the appointment for doctor panel

const appointmentCancel = async (req, res) => {
    try {
        const docId = req.docId;
        const { appointmentId } = req.body;
        const appointmentData = await appointmentModel.findById(appointmentId)
        if (appointmentData && appointmentData.docId === docId) {
            await appointmentModel.findByIdAndUpdate(appointmentId, { cancelled: true })
            res.json({ success: true, message: "appointment cancelled" });
        } else {
            res.json({ success: false, message: "Cancellation  failed" });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}



// api for get dashboard data for doctor panel

const doctorDashboard = async (req, res) => {
    try {
        const docId = req.docId;
        const appointments = await appointmentModel.find({ docId })

        let earnings = 0;
        appointments.map((item) => {
            if (appointments.isCompleted || item.payment) {
                earnings += item.amount
            }
        })
        let patients = []

        appointments.map((item) => {
            if (!patients.includes(item.userId)) {
                patients.push(item.userId)
            }
        })

        const dashData = {
            earnings,
            appointments: appointments.length,
            patients: patients.length,
            latestAppointments: appointments.reverse().slice(0, 5)
        }
        res.json({ success: true, dashData })
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}


// api for get doctor profile for doctor panel
const doctorProfile = async (req, res) => {
    try {
        const docId = req.docId;
        const profileData = await doctorModel.findById(docId).select("-password");
        res.json({ success: true, profileData })
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

// api for update the pofile for doctor pannel
const updateDocProfile = async (req, res) => {
    try {
        const docId = req.docId;
        const { fees, address, available } = req.body;
        await doctorModel.findByIdAndUpdate(docId, { fees, address, available })
        res.json({ success: true, message: "Profile updated" })
    } catch (error) {
        res.json({ success: false, message: error.message });
    }
}

export { changeAvailablity, doctorList, loginDoctor, appointmentDoctor, appointmentCancel, appointmentComplete, doctorDashboard, doctorProfile, updateDocProfile };
