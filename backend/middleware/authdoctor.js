

import jwt from "jsonwebtoken";

const authDoctor = (req, res, next) => {
    try {
        const token = req.headers.dtoken;
        if (!token) {
            return res.status(401).json({ success: false, message: "Not authorized, login again" });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.docId = decoded.id; // ✅ attach docId directly to req

        next();
    } catch (error) {
        res.status(401).json({ success: false, message: error.message });
    }
};

export default authDoctor;
