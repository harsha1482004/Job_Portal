const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");


exports.testUser = (req, res) => {
  res.json({
    success: true,
    message: "Test API Working"
  });
};

exports.registerUser = async (req, res) => {

  try {

    const { name, email, password, role } = req.body;

    const existingUser = await User.findOne({ email });

    if (existingUser) {
      return res.status(400).json({
        success: false,
        message: "User already exists"
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      name,
      email,
      password: hashedPassword,
      role
    });

    res.status(201).json({
      success: true,
      message: "User Registered Successfully"
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message
    });

  }

};

exports.getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json({
      success: true,
      users
    });

  } 
  catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.loginUser = async (req, res) => {

  try {

    const { email, password } = req.body;

    const user = await User.findOne({ email });

    if (!user) {
      return res.status(400).json({
        success: false,
        message: "Invalid Email"
      });
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(400).json({
        success: false,
        message: "Invalid Password"
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
        role: user.role
      },
       process.env.JWT_SECRET,
      {
        expiresIn: "7d"
      }
    );

    res.status(200).json({
      success: true,
      message: "Login Successful",
      token, 
      user
    });
  } 
  catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

exports.getProfile = async (req, res) => {

  res.json({
    success: true,
    message: "Protected Profile",
    user: req.user
  });

};

exports.uploadResume = async (req, res) => {

    try {

        const user = await User.findByIdAndUpdate(
            req.user.id,
            {
                resume: req.file.path
            },
            { new: true }
        );

        res.json({
            success: true,
            message: "Resume Uploaded",
            user
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

exports.updateProfile =
async (req,res)=>{

    try{

        const user =
        await User.findById(
            req.user.id
        );

        if(!user){

            return res
            .status(404)
            .json({

                success:false,

                message:
                "User not found"

            });

        }

        user.name =
        req.body.name ||
        user.name;

        user.skills =
        req.body.skills ||
        user.skills;

        user.resume =
        req.body.resume ||
        user.resume;

        await user.save();

        res.json({

            success:true,

            message:
            "Profile Updated",

            user

        });

    }

    catch(error){

        res.status(500).json({

            success:false,

            message:
            error.message

        });

    }

};

exports.getFullProfile =
async (req, res) => {

    const user =
      await User.findById(
          req.user.id
      );

    res.json({
        success: true,
        user
    });

};

