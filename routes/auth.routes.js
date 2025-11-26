const express = require("express");
const route = express.Router();
const authController = require("../controllers/auth.controller");
const verifyUserReqBody = require("../middlewares/verifyUserReqBody");

route.post(
  "/auth/signup",
  [verifyUserReqBody.validateUserReqBody],
  authController.signUp,
);

route.post("/auth/signin", authController.singin);

module.exports = route;
