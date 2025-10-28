const express = require("express");

const router = express.Router();

const {createUserAuth,loginpage} = require("../controllers/user");

router.post("/",createUserAuth);
router.post("/login",loginpage);



module.exports = router;