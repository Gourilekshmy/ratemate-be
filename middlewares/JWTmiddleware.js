//check for token in this req.header
//res.status(406).json('please login')
//if token : import jwt,use jwt.verify method using the secret key
//if verified: go to controller using next()
//if token is not verified:res.status(401).json(invalid token)

const jwt = require("jsonwebtoken");

const jwtMiddleware = (req, res, next) => {
  console.log("inside jwt middleware");

  //to avoid bearer word
  let token = req.headers.authorization.split(" ")[1];

  if (token) {
    try {
      let tokenVerify = jwt.verify(token, process.env.JwtSecretKey);
      console.log(tokenVerify);
      req.user = tokenVerify;
      next();
    } catch (error) {
      res.status(401).json({ message: "Invalid Token" });
    }
  } else {
    res.status(406).json({ message: "Please Login" });
  }
};

module.exports = jwtMiddleware;
