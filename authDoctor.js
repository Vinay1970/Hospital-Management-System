import jwt from "jsonwebtoken";

const authDoctor = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res
        .status(401)
        .json({ success: false, message: "No dToken provided" });
    }

    const dToken = authHeader.split(" ")[1];

    const decoded = jwt.verify(dToken, process.env.JWT_SECRET);
    
    req.doctorId = decoded.id;
    return next();
  } catch (error) {
    return res
      .status(403)
      .json({ success: false, message: "Invalid or expired token" });
  }
};

export default authDoctor;
