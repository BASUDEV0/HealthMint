
import validator from "validator"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import userModel from "../models/user.model.js";
import { v2 as cloudinary } from "cloudinary"
import doctorModel from "../models/doctor.model.js";
import appointmentModel from "../models/appointmentModel.js";
import razorpay from "razorpay"

// api to register user 

const registerUser = async (req, res) => {
    try {
        const { name, password, email } = req.body;
        if (!name || !password || !email) {
            return res.json({ success: false, message: "missing details" })
        }

        // validating email using validator package
        if (!validator.isEmail(email)) {
            return res.json({ success: false, message: "enter a valid email" })
        }

        // validate password
        if (password.length < 8) {
            return res.json({ success: false, message: "please set a strong password" })
        }

        // hashing user password

        const salt = await bcrypt.genSalt(10);
        const hashPassword = await bcrypt.hash(password, salt)

        const userData = {
            name,
            password: hashPassword,
            email
        }
        const newUser = new userModel(userData)
        const user = await newUser.save();

        //  generate the token
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)
        res.json({ success: true, token })
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


// api for log in user

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email })

        if (!user) {
            return res.json({ success: false, message: "user doesn't exist" })
        }

        const isMatch = await bcrypt.compare(password, user.password)
        if (isMatch) {
            const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET)
            res.json({ success: true, token })
        } else {
            res.json({ success: false, message: "invalid credentials" })
        }
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


// api to get user profile data

const getProfile = async (req, res) => {
    try {
        const userId = req.userId;
        // console.log(userId)
        const userData = await userModel.findById(userId).select("-password")
        res.json({ success: true, userData })
        // console.log(userData)
    } catch (error) {
        res.json({ success: false, message: error.message })

    }
}

// api for update the user profile

const updateProfile = async (req, res) => {
    try {
        const userId = req.userId;
        const { name, phone, address, dob, gender } = req.body;
        const imageFile = req.file;
        if (!name || !phone || !address || !dob || !gender) {
            return res.json({
                success: false, message: "missing details"
            })
        }

        await userModel.findByIdAndUpdate(userId, { name, phone, address: JSON.parse(address), dob, gender });

        if (imageFile) {
            // upload image to cloudinary
            const imageUpload = await cloudinary.uploader.upload(imageFile.path,
                {
                    resource_type: "image"
                }
            )
            const imageUrl = imageUpload.secure_url;
            await userModel.findByIdAndUpdate(userId, { image: imageUrl })
        }
        res.json({ success: true, message: "profile updated" })

    } catch (error) {
        res.json({ success: false, message: error.message })

    }
}


// api to book appointment

const bookAppointment = async (req, res) => {
    try {
        const userId = req.userId;
        const { docId, slotDate, slotTime } = req.body;

        const docData = await doctorModel.findById(docId).select("-password")

        if (!docData.available) {
            return res.json({ success: false, message: "doctor not available" })
        }

        let slots_booked = docData.slots_booked

        // checking for slot availablity
        if (slots_booked[slotDate]) {
            if (slots_booked[slotDate].includes(slotTime)) {
                res.json({ success: false, message: "slot is not available" })
            } else {
                slots_booked[slotDate].push(slotTime)
            }
        } else {
            slots_booked[slotDate] = []
            slots_booked[slotDate].push(slotTime)
        }

        const userData = await userModel.findById(userId).select("-password");

        const cleanDocData = docData.toObject();
        delete cleanDocData.slots_booked;


        const appointmentData = {
            userId,
            docId,
            userData,
            docData: cleanDocData,
            amount: docData.fees,
            slotTime,
            slotDate,
            date: Date.now()
        }
        const newAppointment = new appointmentModel(appointmentData)
        await newAppointment.save()

        // save new slots data in docData
        await doctorModel.findByIdAndUpdate(docId, { slots_booked })
        res.json({ success: true, message: "appointment booked" })

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}



// apit to get user appointment for frontend  my-appointments page

const listAppointment = async (req, res) => {
    try {
        const userId = req.userId;
        const appointments = await appointmentModel.find({ userId })
        res.json({ success: true, appointments })
        // console.log("appointments data", appointments)
    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}


// api for the cancel the appointments
const cancelAppointment = async (req, res) => {
    try {
        const userId = req.userId;
        const { appointmentId } = req.body;

        const appointmentData = await appointmentModel.findById(appointmentId)

        // verify appointment user
        if (appointmentData.userId !== userId) {
            return res.json({ success: false, message: "Unauthorized Action " })
        }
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


// api to make payment of appointmeny using razorpay


const paymentRazorpay = async (req, res) => {
    try {

    } catch (error) {
        res.json({ success: false, message: error.message })
    }
}
export { registerUser, loginUser, getProfile, updateProfile, bookAppointment, listAppointment, cancelAppointment } 