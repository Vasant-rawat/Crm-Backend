const bcrypt = require("bcrypt");
const User = require("../models/user.model");
const constants = require("../utils/constant");
const jwt = require("jsonwebtoken");
const config = require("../configs/auth.config");
exports.signUp = async (req, res) => {
  let userStatus = null;
  if (!req.body.userType || req.body.userType == constants.userType.customer) {
    userStatus = constants.userStatus.approved;
  } else {
    userStatus = constants.userStatus.pending;
  }
  const userObj = {
    name: req.body.name,
    userId: req.body.userId,
    email: req.body.email,
    password: bcrypt.hashSync(req.body.password, 8),
    role: req.body.role,
    userStatus: userStatus,
  };
  try {
    const userCreated = await User.create(userObj);
    const postRes = {
      name: userCreated.name,
      email: userCreated.email,
      userId: userCreated.userId,
      userType: userCreated.userType,
      status: userCreated.userStatus,
      createAt: userCreated.createdAt,
      updateAt: userCreated.updatedAt,
    };
    res.status(200).send(postRes);
  } catch (err) {
    console.log("ERROR WHILE SIGNING UP:", err);
    res.status(500).send({
      message: "Some Error while Creating User",
    });
  }
};
exports.singin = async (req, res) => {
  const user = await User.findOne({ userId: req.body.userId });
  if (user == null) {
    res.status(400).send({
      message: `User Id passed : ${req.body.userId}is not correct `,
    });
    return;
  }

  const passwordIsValid = bcrypt.compareSync(req.body.password, user.password);
  if (!passwordIsValid) {
    return res.status(401).send({
      accessToken: null,
      message: "Invalid Password",
    });
  }
  if (user.userStatus != constants.userStatus.approved) {
    res.status(400).send({
      message: `Cant allow the login as the user  status  is not approved : Current Status : ${user.userStatus}`,
    });
  }
  const token = jwt.sing({ id: user.userId }, config.secret, {
    expiresIn: 120,
  });

  return res.status(200).send({
    name: user.name,
    userId: user.userId,
    email: user.email,
    userStaus: user.status,
    accessToken: token,
  });
};
