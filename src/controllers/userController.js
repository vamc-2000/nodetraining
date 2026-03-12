 const userService = require("../services/userService")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

exports.register = async (req, res) => {
  const user = await userService.registerUser(req.body)
  res.json(user)
}

exports.login = async (req, res) => {

  const user = await userService.getUserByEmail(req.body.email)

  if (!user) return res.status(404).json("User not found")

  const match = await bcrypt.compare(req.body.password, user.password)

  if (!match) return res.status(400).json("Invalid password")

  const token = jwt.sign({ id: user._id }, "secretKey")

  res.json({ token , user })
}

exports.getProfile = async (req, res) => {
  const user = await userService.getProfile(req.userId)
  res.json(user)
}

exports.updateProfile = async (req, res) => {
  const user = await userService.updateProfile(req.userId, req.body)
  res.json(user)
}