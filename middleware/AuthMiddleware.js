const { verify } = require("jsonwebtoken");

function validateTokenMiddleware(req, res, next) {
  const rawAccessToken = req.headers.authorization;

  if (!rawAccessToken) {
    return res.status(401).json({
      message: "raw access",
    });
  }

  const accessToken = req.headers.authorization.split(" ")[1];
  

  if (!accessToken || accessToken === "null") {
    return res.status(401).json({
      message: "null",
    });
  }

  const verifyToken = verify(accessToken, process.env.AUTH_SECRET_KEY);

  if (verifyToken) {
    console.log("token verified")
    req.user = verifyToken;
    next();
  } else {
    return res.status(401).json({
      message: "verify token",
    });
  }
}

module.exports = {
  validateTokenMiddleware,
};