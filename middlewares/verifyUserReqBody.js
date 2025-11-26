const User = require("../models/user.model");
const constants = require("../utils/constant");
validateUserReqestBody = async (req, res, next) => {
  if (!req.body.name) {
    res.status(400).send({ error: "User Name is required" });
    return;
  }
  if (!req.body.userId) {
    res.status(400).send({ error: "User Id is required" });
    return;
  }
  if (!req.body.userId) {
    res.status(400).send({ error: "User Id is required" });
    return;
  }
  const user = await User.findById(req.body.userId);

  if (user != null) {
    res.status(400).send({ error: "User Id is already exists" });
    return;
  }
  const user1 = await User.findById({ email: req.body.email });
  if (user != null) {
    res.status(400).send({ error: "Email is Already being use" });
    return;
  }
  if (!req.body.email) {
    res.status(400).send({ error: "Email is required" });
    return;
  }
  if (!req.body.password) {
    res.status(400).send({ error: "Password is required" });
    return;
  }

  const possibleUserTypes = [
    constants.userType.customer,
    constants.userType.admin,
    constants.userType.engineer,
  ];
  if (req.body.userType && !possibleUserTypes.includes(req.body.userType)) {
    res.status(400).send({
      message: "User Type  passed is failed!.. Please correct and re-try  !",
    });
    return;
  }
  next();
};

module.exports = {
  validateUserReqBody: validateUserReqestBody,
};
