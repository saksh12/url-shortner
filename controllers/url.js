const shortid = require("shortid");
const URL = require("../models/url")



async function handleGenerateNewShortUrl(req,res){
    const body = req.body;
    if(!body.url) return res.status(400).json({error:"You are required to enter a URL"})

    const shortID=shortid();


    await URL.create({
        shortId: shortID,
        visitHistory: [],
        redirectURL:body.url,
    })

    return res.render("home",
        {id:shortID})
}

async function handleGetAndRedirect(req,res){
    const shortId = req.params.shortId;
    const entry = await URL.findOneAndUpdate({
        shortId
    },
    {$push: {
        visitHistory: {
            timestamp: Date.now(),

        },

    },
},
);
    res.redirect(entry.redirectURL);

};

async function handleGetAnalyics(req,res){
    const shortId = req.params.shortId;
    const result = await URL.findOne({shortId});
    return res.json({
        totalClicks: result.visitHistory.length,
        analytics: result.visitHistory,
    });
};

module.exports={
    handleGenerateNewShortUrl,
    handleGetAndRedirect,
    handleGetAnalyics,
}