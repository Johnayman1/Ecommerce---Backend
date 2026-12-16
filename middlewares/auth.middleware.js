const jwt = require("jsonwebtoken");
const User = require("../models/user.model");

exports.authanticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return res.status(401).json({ message: "No token provided" });
  }

  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.SECRET_KEY);
    const myUser = await User.findById(decoded.id);
    if (!myUser) {
      return res.status(401).json({ message: "Invalid token provided" });
    }
    req.user = myUser;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token provided" });
  }
};
