const express = require("express");

const router = express.Router();

const{handleGenerateNewShortUrl,handleGetAnalyics,handleGetAndRedirect} = require("../controllers/url")

router.post("/",handleGenerateNewShortUrl);

router.get("/:shortId",handleGetAndRedirect);

router.get("/analytics/:shortId",handleGetAnalyics);








module.exports= router;