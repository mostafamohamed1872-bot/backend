const express = require("express");
const bcrypt = require("bcrypt");
const User = require("../models/User");
const jwt = require("jsonwebtoken");

const router = express.Router();


const blockedUsernames = [
  "admin",
  "root",
  "test",
  "null",
  "undefined"
];


// Login
router.post("/login", async (req, res) => {

  const { username, password } = req.body;


  if (!username || !password) {
    return res.status(400).json({
      success: false,
      message: "Username and password are required"
    });
  }


  const user = await User.findOne({
    username: username
  });


  if (!user) {
    return res.status(401).json({
      success: false,
      message: "Invalid username or password"
    });
  }


  const passwordMatch = await bcrypt.compare(
    password,
    user.password
  );


  if (passwordMatch) {

  const token = jwt.sign(
    {
      id: user._id,
      username: user.username
    },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d"
    }
  );


  return res.json({
    success: true,
    message: "Login successful",
    token: token
  });


  } else {

    return res.status(401).json({
      success: false,
      message: "Invalid username or password"
    });

  }

});




// Register
router.post("/register", async (req, res) => {


  let {
    username,
    email,
    password,
    confirmPassword
  } = req.body;



  if (!username || !email || !password || !confirmPassword) {
    return res.status(400).json({
      success: false,
      message: "All fields are required"
    });
  }



  username = username.trim();
  email = email.trim();



  if (username.length < 3) {
    return res.status(400).json({
      success: false,
      message: "Username must be at least 3 characters"
    });
  }



  if (blockedUsernames.includes(username.toLowerCase())) {
    return res.status(400).json({
      success: false,
      message: "This username is not allowed"
    });
  }



  const usernameRegex = /^[a-zA-Z0-9_]+$/;


  if (!usernameRegex.test(username)) {
    return res.status(400).json({
      success: false,
      message: "Username contains invalid characters"
    });
  }



  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;


  if (!emailRegex.test(email)) {
    return res.status(400).json({
      success: false,
      message: "Invalid email format"
    });
  }



  if (password.length < 10) {
    return res.status(400).json({
      success: false,
      message: "Password must be at least 10 characters"
    });
  }



  if (password !== confirmPassword) {
    return res.status(400).json({
      success: false,
      message: "Passwords do not match"
    });
  }




  const existingUser = await User.findOne({
    $or: [
      { username: username },
      { email: email }
    ]
  });



  if (existingUser) {
    return res.status(409).json({
      success: false,
      message: "Username or email already exists"
    });
  }




  const hashedPassword = await bcrypt.hash(password, 10);



  await User.create({
    username,
    email,
    password: hashedPassword
  });



  res.json({
    success: true,
    message: "User registered successfully",
    user: {
      username,
      email
    }
  });


});





// Get Users
router.get("/users", async (req, res) => {


  const users = await User.find();


  res.json(
    users.map((user) => ({
      username: user.username,
      email: user.email
    }))
  );


});



module.exports = router;