const express = require('express')
const { connectToMongo } = require('./connectDB')
const path = require('path') 
const cookieParser = require('cookie-parser')
const { checkForAuthentication, restrictTo } = require('./middlewares/auth')

// models
const modelUrl = require('./models/modelUrl')
const user = require('./models/user')

// routes importing
const urlRoutes = require('./routes/url')
const staticRoutes = require('./routes/staticRoute')
const userRoutes = require('./routes/user')

port = 2222
const app = express()

// connection
connectToMongo('mongodb://127.0.0.1:27017/url-shortner').then(() => {
    console.log(`database is connected to server !! port: ${port}`);
})

// middleware
app.use(express.json()) 
app.use(express.urlencoded({ extended:false })) 
app.use(cookieParser())
app.use(checkForAuthentication)       // check for authentication not for authorized
/*
    difference bw authentication and authorization:
    authentication: for the whole code not for particular route eg.(entry in a hotel)
    authorization: for the particular route eg.(entry in a paricular room, entry in particular office, loby and other rooms)
*/

// setting for ejs
app.set('view engine','ejs') 
app.set('views', path.resolve('./views')) 

// all routes on which it works
app.use('/url', restrictTo(['normal', 'admin']), urlRoutes)         // access to url routes -> normal and admin to all
app.use('/user', userRoutes) 
app.use('/', staticRoutes) 

app.listen(port, () => console.log(`server started at port: ${port}`))

