const express = require("express");
const {connectMongoDB} = require("./connect");
const URL = require("./models/url")
const path = require("path");
const cookieParser = require("cookie-parser");
const {checkForAuthentication, restrictTo} = require("./middlewares/auth")

//Routes
const staticRouter = require("./routes/staticRouter");
const urlRouter = require("./routes/url");
const userRouter = require("./routes/user");


const app = express();
const PORT = 8001;

connectMongoDB("mongodb://127.0.0.1:27017/short-url")
.then(() => console.log("MongoDB Connected"));

app.set("view engine","ejs");
app.set("views",path.resolve("./views"));

//middlewear
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({extended:false}));
app.use(checkForAuthentication);


//app.use("/url",restrictToLoggedInUserOnly, urlRouter);
app.use("/url", restrictTo(["NORMAL","ADMIN"]), urlRouter);
app.use("/user",userRouter);

app.use("/analytics/:shortId",urlRouter)
app.use("/",staticRouter);
app.use("/:shortId",urlRouter)


app.listen(PORT, () => console.log("Server Started"));