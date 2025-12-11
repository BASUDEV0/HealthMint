import express from "express"
import { addDoctor, adminDashboard, allDoctors, appointmentCancel, appointmentsAdmin, loginAdmin } from "../controllers/adminController.js"
import upload from "../middleware/multer.js"
import authAdmin from "../middleware/auth.js";
import { changeAvailablity } from "../controllers/doctorController.js";

const adminRouter = express.Router();

adminRouter.post("/add-doctor", upload.single("image"), authAdmin, addDoctor)
adminRouter.post("/login", loginAdmin)
adminRouter.post("/all-doctors", authAdmin, allDoctors)
adminRouter.get("/appointments", authAdmin, appointmentsAdmin)
adminRouter.post("/cancel-appoinment", authAdmin, appointmentCancel)
adminRouter.get("/dashboard", authAdmin, adminDashboard)
adminRouter.post("/change-availablity", authAdmin, changeAvailablity)

export default adminRouter