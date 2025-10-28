//const sessionIdToUserMap = new Map();

const jwt = require("jsonwebtoken");
const secret = "Sakshi$1206$wow";

/*function setUser(id, user){
    sessionIdToUserMap.set(id,user);
}*/

function setUser(user){
    return jwt.sign({
        _id: user._id,
        email: user.email,
        role: user.role,
    }, secret)
}

/*function getUser(id){
    return sessionIdToUserMap.get(id);
}*/

function getUser(token){
    return jwt.verify(token,secret)
}

module.exports = {
    setUser,
    getUser
}