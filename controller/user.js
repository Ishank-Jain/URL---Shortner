const User = require('../models/user')  // controller me capital U hai
const {v4: uuidv4} = require('uuid') // 
const {setUser} = require('../services/auth')

async function handleUserSignUp(req, res){
    const {name, password, email} = req.body
    await  User.create({
        name:  name,
        email: email,
        password: password ,
    })
    return res.redirect('/login')
}

async function handleUserLogin(req, res){
    const {email, password} = req.body
    const user = await User.findOne({email, password})
    // console.log(user);
    if (!user){
        return res.render('login', {
            error: 'invalid username or password'
        })
        console.log('invalid username or password');
    }
    
    const token = setUser(user)
    res.cookie('token', token)
    return res.redirect('/')
    // return res.()
}

async function showLoginPage(req, res) {
    return res.render('login')
}

module.exports = {
    handleUserSignUp,
    handleUserLogin,
    showLoginPage
}