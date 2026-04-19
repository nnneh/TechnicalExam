const User = require("../models/user");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");



const getUser = async (req, res) => {
  const data = await User.find().select("fullName");
  res.json(data);
};

const registerUser = async (req, res) => {
    const email = await User.find({email: req.body.email});
    if(!email) {
        return res.status(404).json({msg: "Email already exist"});
    }
    const password = await User.findOne({password: req.body.password});
    if(!password){
        return res.status(404).json({msg: "password"})
    }
}


const loginUser = async (req, res) => {
  const user = await User.findOne({ email: req.body.email });
  if (!user) {
    return res.status(404).json({ msg: "Email not found" });
  }

  const isMatched = await bcrypt.compare(req.body.password, user.password);
  if (!isMatched) return res.status(400).json({ msg: "Invalid password" });
  
  const token = await jwt.sign(
    {
      data: req.body.email,
    },
    process.env.SECRET_KEY,
    { expiresIn: "1h" }
  );
  res.json({
    data: user,
    token,
    isLoggedIn: true,
    msg: "logged in successful",
  });
};

module.exports = { getUser, loginUser };



