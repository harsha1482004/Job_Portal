const jwt = require("jsonwebtoken");

const protect = async (req, res, next) => {

  try {

    console.log("Middleware Hit");

    const authHeader =
      req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        message: "No Token"
      });
    }

    const token =
      authHeader.startsWith("Bearer ")
        ? authHeader.split(" ")[1]
        : authHeader;

    console.log("TOKEN RECEIVED:", token);
    console.log("TYPE:", typeof token);

    if (!token) {
      return res.status(401).json({
        success: false,
        message: "No Token"
      });
    }

    const decoded = jwt.verify( token, process.env.JWT_SECRET);
    console.log("DECODED :", decoded);

    req.user = decoded;

    next();

  } catch (error) {

    console.log(error);

    res.status(401).json({
      success: false,
      message: "Unauthorized"
    });

  }

};

module.exports = protect;