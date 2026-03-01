import jwt from "jsonwebtoken";

// Admin authentication middleware
const authAdmin = async (req, res, next) => {
  try {
    console.log("🔐 Running authAdmin middleware");
    // console.log("All headers:", req.headers);

    // Look for Authorization header
    const authHeader = req.headers["authorization"] || req.headers["token"];
    if (!authHeader) {
      return res.status(401).json({ success: false, message: "Token missing" });
    }

    // Strip "Bearer " if present
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    // Verify token
    const token_decode = jwt.verify(token, process.env.JWT_SECRET);

    // Validate payload against env values
    if (
      token_decode.email !== process.env.ADMIN_EMAIL ||
      token_decode.role !== "admin"
    ) {
      return res
        .status(403)
        .json({ success: false, message: "Unauthorized access" });
    }

    // Pass control to next middleware/route
    next();
  } catch (error) {
    console.error("Auth error:", error.message);
    res
      .status(401)
      .json({ success: false, message: "Invalid or expired token" });
  }
};

export default authAdmin;
