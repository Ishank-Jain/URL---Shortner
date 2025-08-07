const {nanoid} = require("nanoid")
const modelUrl = require('../models/modelUrl')

// iska kaam post route vala hai -> data lena aur shorten id de dena
async function handleUrlShortner(req, res) {
    const body = req.body
    if(!body.url) {
        return res.status(400).json(`error: url is needed`)
    } 
        const shortId = nanoid(8)
        // jo hamara model url hai -> matlab jo humne model banaya hai db me schema ki madad se - usme change kar raha abb -> down
        await modelUrl.create({         
            shortenId: shortId,
            origId: body.url,
            visitHistory: [],
            createdBy: req.user._id // jo middleware me user ko req.user me daala tha, abb usse maine _id le li
        })
        console.log(`${shortId}`);
        return res.render('home', {
            id: shortId
        })    
}

// iska kaam hai ki saari updaates visitHistory me save kare
async function handleGetMethod(req, res){
    const shortenId = req.params.shortId
    const entry = await modelUrl.findOneAndUpdate( // phele find karo shortenId vali entry fir update kar do
        { shortenId }, { $push: {
            visitHistory: {
                timestamp: Date.now()
            }
        }
    })
    console.log(entry);
    res.redirect(entry.origId) // vapis dikha do -> redirect
}

// analytics ko dikhane ka kaam
async function handleAnalytics(req, res){
    const shortenId = req.params.shortId
    const entry = await modelUrl.findOne({shortenId})
    return res.json({
        'message': 'Analytics Data',
        'totalClicks': entry.visitHistory.length,
        'visitHistory': entry.visitHistory   
    })
}

module.exports = {
    handleUrlShortner,
    handleGetMethod,
    handleAnalytics
}