const express = require('express')
const modelUrl = require('../models/modelUrl')
const { restrictTo } = require('../middlewares/auth')
const router = express.Router()

router.get('/admin/urls', restrictTo(['admin']), async (req, res) => {      // access to all -> admin
    const allUrls = await modelUrl.find({}).populate('createdBy', 'name');

    return res.render('home', {
        urls: allUrls
    })
})

router.get('/', restrictTo(['normal', 'admin']),async (req, res) => {       // acces to particular routes -> normal, admin also
    // if(!req.user) return res.redirect('/login') // already done in checkForAuthentication

    const allURLs = await modelUrl.find({ createdBy: req.user._id })
    return res.render('home', {
        urls: allURLs 
    })
})

router.get('/signup', (req, res) => {
    return res.render('signup')
})

router.get('/login', (req, res) => {
    return res.render('login')
})

module.exports = router