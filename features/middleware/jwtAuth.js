import jwt from "jsonwebtoken";

const jwtAuth = (req, res, next) => {
  const cookie = req.cookies;
  if (!cookie) {
    return res
      .status(401)
      .json({ message: "Authorization cookie token missing" });
  }

  const token = cookie.token;

  if (!token) {
    return res.status(401).json({ success: false, message: "Token missing" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.id;
    next();
  } catch (err) {
    console.error(err.message);
    return res.status(401).json({ message: "Invalid token" });
  }
};

export default jwtAuth;
