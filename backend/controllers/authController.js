const User = require("../models/User")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")

exports.userRegister = async (req, res) => {
    console.log("reqbody------>",req.body.fullName)
    try {
        const { fullName, email, password } = req.body;
        const user = { fullName, email, password }
        const newUser = await User.create(user);
        res.status(201).json({
            success: true,
            user: newUser,
            message: "user registered succssfully"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });

    }

    // res.status(200).json({
    //     mess:"user registerd successfully",
    //     status:true,
    //     user
    // })

}
exports.userLogin = async (req, res) => {
  try {

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "please enter all data"
      });
    }

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "invalid credentials"
      });
    }

    const isMatched = await bcrypt.compare(password, user.password);

    if (!isMatched) {
      return res.status(401).json({
        success: false,
        message: "invalid credentials"
      });
    }

    const payload = {
      userId: user._id,
      userRole: user.role
    };

    const token = jwt.sign(payload, process.env.JWT_SECRET_KEY, {
      expiresIn: "50m"
    });

    res
      .status(200)
      .cookie("token", token, {
        httpOnly: true,
        sameSite: "lax",
        secure: false,
        maxAge: 50 * 60 * 1000
      })
      .json({
        success: true,
        message: "User logged successfully",
        user
      });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }
};