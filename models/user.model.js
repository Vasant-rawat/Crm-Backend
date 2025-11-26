const mongoose = require("mongoose");
const constants = require("../utils/constant");
const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    userId: {
      type: String,
      required: true,

      unique: true,
    },
    email: {
      type: String,
      required: true,
      lowercase: true,
      minLength: 5,
    },
    password: {
      type: String,
      required: true,
      minLength: 10,
    },
    userType: {
      type: String,
      enum: [
        constants.userType.customer,
        constants.userType.admin,
        constants.userType.engineer,
      ],
      default: constants.userType.customer,
    },
    userStatus: {
      type: String,
      enum: [
        constants.userStatus.approved,
        constants.userStatus.pending,
        constants.userStatus.blocked,
      ],
      required: true,
      default: constants.userType.admin,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", userSchema);
