
const User = require("../models/user");
const {v4: uuidv4} = require("uuid");
const {setUser} = require("../services/auth")


async function createUserAuth(req,res){
    const{name, email, password} = req.body;
    await User.create({
        name,
        email,
        password,
    })

    return res.render("home");


}

async function loginpage(req,res){
    const{email,password} = req.body;
    const user = await User.findOne({email,password})
    if(!user) 
        return res.render("login");
    
    //const sessionId = uuidv4();
    const token = setUser(user);
    //res.cookie("uid",sessionId);
    res.cookie("token",token);
    return res.render("home");

}

module.exports = {
    createUserAuth,
    loginpage,
};

