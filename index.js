const express = require('express')
const { connectToMongo } = require('./connectDB')
const { modelUrl } = require('./models/modelUrl')
const urlRoutes = require('./routes/route')

// giving port number
port = 1111

// connection of node.js to mongo
connectToMongo('mongodb://127.0.0.1:27017/url-shortner').then(() => {
    console.log(`database is connected to server !!`);
})

// making of express app
const app = express()

// model of the mongo
modelUrl()

app.use(express.json()) // will parse the incoming bodies into the server matlab middleware hai jo ki body se data leke yaha dega

// all routes on which it works
app.use('/url', urlRoutes)

app.listen(port, () => console.log(`server started at port: ${port}`))