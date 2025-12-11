import { v2 as cloudinary } from "cloudinary"
import bcrypt from "bcrypt"
import validator from "validator";
import doctorModel from "../models/doctor.model.js"
import jwt from "jsonwebtoken"
import appointmentModel from "../models/appointmentModel.js";
import userModel from "../models/user.model.js";
//  Api for adding doctor

const addDoctor = async (req, res) => {
    try {
        const { name, email, password, speciality, degree, experience, fees, about, address } = req.body;
        const imageFile = req.file;

        // checking for all data to add doctor
        if (!name || !email || !password || !speciality || !degree || !experience || !fees || !about || !address) {


            return res.json({ success: false, message: "missing  details" })
        }
        // validating email format
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "please enter s valid email" })
        }

        // validate password
        if (password.length < 8) {
            return res.json({ success: false, message: "Enter a strong Passwprd" })
        }

        // hashing doctor password
        const salt = await bcrypt.genSalt(10)
        const hashedPassword = await bcrypt.hash(password, salt)

        // upload image to cloudinaery

        const imageUpload = await cloudinary.uploader.upload(imageFile.path, { resource_type: "image" });
        const imageUrl = imageUpload.secure_url;

        const doctorData = {
            name,
            email,
            image: imageUrl,
            password: hashedPassword,
            speciality,
            degree,
            experience,
            about,
            fees,
            address: JSON.parse(address),
            date: Date.now()
        }
        const newDoctor = new doctorModel(doctorData);
        // console.log(newDoctor);
        await newDoctor.save();

        res.json({ success: true, message: "Doctor Added" })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


// Api for admin Login

const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body;
        if (email === process.env.ADMIN_EMAIL && password === process.env.ADMIN_PASSWORD) {
            const token = jwt.sign({ email }, process.env.JWT_SECRET)
            // console.log("ENV:", process.env.ADMIN_EMAIL, process.env.ADMIN_PASSWORD);

            res.json({ success: true, token })

        } else {
            res.json({ success: false, message: "invalid credentials" })
        }
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}

// Api to get all  doctors list for admin pannel

const allDoctors = async (req, res) => {
    try {
        const doctors = await doctorModel.find({}).select("-password")
        res.json({ success: true, doctors })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


// api to get all appointments list 

const appointmentsAdmin = async (req, res) => {
    try {
        const appointments = await appointmentModel.find({})
        res.json({ success: true, appointments })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


// api for appointment cancellation

const appointmentCancel = async (req, res) => {
    try {
        const { appointmentId } = req.body;

        const appointmentData = await appointmentModel.findById(appointmentId)

        await appointmentModel.findByIdAndUpdate(appointmentId, { cancelled: true })

        // relasing doc slot

        const { docId, slotDate, slotTime } = appointmentData;
        const doctorData = await doctorModel.findById(docId)
        let slots_booked = doctorData.slots_booked

        slots_booked[slotDate] = slots_booked[slotDate].filter(e => e !== slotTime)

        await doctorModel.findByIdAndUpdate(docId, { slots_booked })
        res.json({ success: true, message: "appointment cancelled" })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


// api for to get  dashboard data for admin pannel

const adminDashboard = async (req, res) => {
    try {

        const doctors = await doctorModel.find({});
        const users = await userModel.find({});
        const appointments = await appointmentModel.find({});

        const dashData = {
            doctors: doctors.length,
            appointments: appointments.length,
            patients: users.length,
            latestAppointments: appointments.reverse().slice(0, 5)
        }
        res.json({ success: true, dashData })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}
export { addDoctor, loginAdmin, allDoctors, appointmentsAdmin, appointmentCancel, adminDashboard }