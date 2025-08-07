const { getUser } = require('../services/auth')

async function checkForAuthentication(req, res, next) {
    // const authHeaderValue = req.headers['authorization'];
    const cookieToken = req.cookies?.token
    console.log(req.cookies);
    req.user = null         // matlab req object me jo user hai vo abhi hai hi nahi means vo null hai
    
    /*
        null meaning :-
        1. absence of any object value or a non-existent value
        2.  It is explicitly assigned to a variable to indicate that it currently holds no meaningful value
    */

    // if (!cookieToken || !authHeaderValue.startsWith('Bearer')) {
    //     console.log('Authorization header missing or invalid');
    //     return next()
    // }

    if (!cookieToken) {
        console.log('cookie nahi mili');
        return next()
    }

    const token = cookieToken
    const user = getUser(token)

    req.user = user;
    next();
}

function restrictTo(roles = []){
    return function(req, res, next) {

        if(!req.user) return res.redirect('/login')

        if(!roles.includes(req.user.role)) return res.end(`you are unAuthorized`)

        next()
    }
}


module.exports = {
    checkForAuthentication,
    restrictTo
}