import express from "express"
import { appointmentCancel, appointmentComplete, appointmentDoctor, doctorDashboard, doctorList, doctorProfile, loginDoctor, updateDocProfile } from "../controllers/doctorController.js";
import authDoctor from "../middleware/authdoctor.js";

const doctorRouter = express.Router();

doctorRouter.get("/doctors-list", doctorList)
doctorRouter.post("/login", loginDoctor)
doctorRouter.get("/appointments", authDoctor, appointmentDoctor)
doctorRouter.post("/complete-appointment", authDoctor, appointmentComplete)
doctorRouter.post("/cancel-appointment", authDoctor, appointmentCancel)
doctorRouter.get("/dashboard", authDoctor, doctorDashboard)
doctorRouter.get("/profile", authDoctor, doctorProfile)
doctorRouter.post("/update-profile", authDoctor, updateDocProfile)
export default doctorRouter