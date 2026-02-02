const jwt = require("jsonwebtoken");
const User = require("../models/User");

const protect = async (req, res, next) => {
  
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer ")
    ) {
      token = req.headers.authorization.split(" ")[1];

      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      req.user = await User.findById(decoded.id).select("-password");

      return next();
    }

    return res.status(401).json({ message: "Not authorized" });
  } catch (error) {
    return res.status(401).json({ message: "Token invalid" });
  }
};

const authorizeAdmin = (req, res, next) => {
  if (req.user.role !== "founder") {
    return res.status(403).json({ message: "Access denied" });
  }
  next();
};

module.exports = { protect, authorizeAdmin };


