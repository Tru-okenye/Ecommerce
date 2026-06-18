//jwt is responsible for create tokens (when logging in),verify tokens (when protecting routes)
//decoded returns info stored inside the token
const jwt = require("jsonwebtoken");

const auth = (req) => {
  const token = req.headers.authorization || "";

  if (!token) return null;

  try {
    const decoded = jwt.verify(token.replace("Bearer ", ""), process.env.JWT_SECRET);
    return decoded; // contains user id
  } catch (err) {
    return null;
  }
};

module.exports = auth;