const express = require("express");
const app = express();
const mongoose = require("mongoose");
const User = require("./models/user.model");
const bcrypt = require("bcrypt");
const authRoutes = require("./routes/auth.routes");
app.use(express.json());
require("dotenv").config();
const PORT = process.env.PORT;
(async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("connected Successfully");
    const user = await User.findOne({ userId: "admin" });
    console.log("user", user);
    if (!user) {
      console.log("Admin not present  ");
      const admin = await User.create({
        userId: "admin",
        email: "vasant@gmail.com",
        name: "vasant",
        userType: "ADMIN",
        password: bcrypt.hashSync("admin123", 10),
      });
      console.log("Admin created :", admin);
    } else {
      console.log("Admin already present");
    }
  } catch (err) {
    console.log("ERROR:", err);
  }
})();

app.use("/crm/api/v1", authRoutes);
app.listen(PORT || 3000, () => {
  console.log(`Server is running on port ${process.env.PORT || 3000}`);
});
