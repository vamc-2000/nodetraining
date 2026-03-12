 const User = require("../models/userModel")
const bcrypt = require("bcryptjs")

exports.registerUser = async (data) => {
  const hashPassword = await bcrypt.hash(data.password, 10)

  const user = new User({
    name: data.name,
    email: data.email,
    password: hashPassword
  })

  return await user.save()
}

exports.getUserByEmail = async (email) => {
  return await User.findOne({ email })
}

exports.updateProfile = async (id, data) => {
  return await User.findByIdAndUpdate(id, data, { new: true })
}

exports.getProfile = async (id) => {
  return await User.findById(id)
}