const User =require("../models/user.model")
const objectConverter=require("../utils/objectConverter")
exports.findAll() =async(req,res)=>{

  const users = await User.findAll();
  return res.status(200).send(objectConverter(users));
}
