const express = require('express')
const { handleUserSignUp, handleUserLogin, showLoginPage} = require('../controller/user')
const router = express.Router()

router.post('/signup', handleUserSignUp) // jo ki signup.ejs me likha hai usne isko trigger kar diya
router.post('/login', handleUserLogin)
// router.get('/login', showLoginPage)

module.exports = router