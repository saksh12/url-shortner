const {getUser} = require("../services/auth")

async function checkForAuthentication(req,res,next){
    //const authorizationHeaderValue = req.headers["athorization"];
    const tokenCookie = req.cookies?.token;
    req.user = null;

    if(
        !tokenCookie
        /*!authorizationHeaderValue ||
        !authorizationHeaderValue.startsWith("Bearer")*/

    )
    return next();

    //const token = authorizationHeaderValue.split("Bearer ")[1];
    const token = tokenCookie;
    const user = getUser(token);

    req.user = user;
    return next();
}

//ADMIN, DEPT ETC ROLE BASED ACCESS...
function restrictTo(roles = []){
    return function(req,res,next){
        if(!req.user) return res.redirect("/login");
        if(!roles.includes(req.user.role)) return res.end("UnAuthorized");
        return next();
    }


}


/*async function restrictToLoggedInUserOnly(req,res,next){
    const userUid = req.cookies?.uid;
    if(!useerUid) return res.render("login");
    const user = getUser(userUid)
    if(!user) return res.render("login");
    req.user = user;
    next();

}*/

module.exports = {
    //restrictToLoggedInUserOnly,
    checkForAuthentication,
    restrictTo,
}