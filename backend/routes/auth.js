//this is the authentication end point where the user can login with their creds ..

const express = require("express");
const router = express.Router(); 
const { body, validationResult } = require("express-validator"); // used to validate like a passsword min length should be >3
const User = require("../models/User");
const bcrypt = require('bcryptjs');//used for the encrypting the pass ie going to be stored in db
var jwt = require('jsonwebtoken');//for generating the token 
const getUser = require("../middleware/getUser"); 


//to check whether some tamperring is done with the token send for loggin in
const SECRET = 'iamBatman';


//ROUTE 1 :create user ka end point
router.post(//using a post method instead of get !!!!
  "/createUser",
  [
    body("name", "entera a valid name").isLength({ min: 3 }),
    body("email", "entera a valid email").isEmail(),
    body("password", "enter a apass len > 3").isLength({ min: 3 }),
  ],
  async (req, res) => {
    const result = validationResult(req);
    if (!result.isEmpty()) {
      //if errors occur these would be shown on the front -end with return status 400;
      return res.status(400).json({ errors: result.array() });
    }validationResult
    try {
      //checking if entered email is unique or not 
      let user = await User.findOne({ email: req.body.email });
      if (user) {
        return res
          .status(400)
          .json({ error: "sorry this email already exists !" });
      }
      salt =await bcrypt.genSaltSync(10);
      var Secpass =await bcrypt.hashSync(req.body.password, salt);


      //create new user 
      // stroing the data into the DB
      user = await User.create({
        name: req.body.name,
        email: req.body.email,
        password:Secpass ,
      })
      const data = {
        user:{
          id : user.id
        }
      }
      const authToken = jwt.sign(data,SECRET);
      console.log(authToken);
      res.json(authToken);
    } catch (error) {
      console.error(error.message);
      res.status(500).send("an error has occured!");
    }
  }
);





//ROUTE 2 : login endpoint if given correct email and password it gives a authToken
router.post(
  "/login",
  [
    body("email", "entera a valid email").isEmail(),
    body("password", "Password should not be empty..").exists()
  ],
  async (req, res) => {
    const result = validationResult(req);//actually result variable should be named errors ...
    if (!result.isEmpty()) {
      //if errors occur these would be shown on the front -end with return status 400;
      return res.status(400).json({ errors: result.array() });
    }

    const {email ,password} = req.body;
    try{
    let user = await User.findOne({ email});
    if(!user){
      res.status(400).json({errors: "Enter valid Credentials...!"});
    }

    const passCompare = bcrypt.compare(password , user.password)
    if(!passCompare){
      res.status(400).json({errors: "Enter valid Credentials...!"});
    }


    const data = {
      user:{
        id : user.id
      }
    }
    const authToken = jwt.sign(data,SECRET);
    res.json(authToken);
   }catch (error) {
    console.error(error.message);
    res.status(500).json("Internal server Error ....!");
  }
  });




//ROUTE 3 : GET USER details using the auth token
router.post("/getUser",getUser,async (req, res) => {
  try {
    userId = req.user.id;
    const user = await User.findById(userId).select("-password")
    res.send(user)
  } catch (error) {
    console.error(error.message);
    res.status(500).json("Internal server Error ....!");
  }
  });




module.exports = router;
