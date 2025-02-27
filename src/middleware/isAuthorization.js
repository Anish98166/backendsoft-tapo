import { Login } from "../schema/loginSchema.js";

const isAuthorization = (roles) => {
  return async (req, res, next) => {
    try {
      //   let id = req._id;
      //   let result = await Login.findById(id);
      let email = req.body.email;
      let result = await Login.findOne({ email: email });

      let tokenRole = result.role;

      if (roles.includes(tokenRole)) {
        next();
      } else {
        console.log(403, "User not authorized");
      }
    } catch (error) {
      res.status(403).json({
        success: false,
        message: "User not authorized",
      });
    }
  };
};

export default isAuthorization;
