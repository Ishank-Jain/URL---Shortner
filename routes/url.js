const express = require('express')
const {handleUrlShortner, handleGetMethod, handleAnalytics} = require('../controller/url')
const router = express.Router()

router.post('/', handleUrlShortner)
router.get('/:shortId', handleGetMethod) // hum dynamically url ko shortId se save kar rahe hai aur usko db me bhi save kar rahe hai
router.get('/analytics/:shortId', handleAnalytics)

module.exports = router