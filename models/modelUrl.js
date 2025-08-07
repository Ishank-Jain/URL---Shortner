const mongoose = require('mongoose')

// making of a schema
const urlSchema = new mongoose.Schema({
    shortenId: {
        type: String,
        required: true,
        unique: true,
    },
    origId: {
        type: String,
        required: true,
    },
    visitHistory: [ { timestamp: {            
        type: Number,
    }} ],
    createdBy: {                                        // ek id dunga jo ki users ko refer karegi
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    }
}, 
    {timestamps: true}
)

// making of a model
const modelUrl = mongoose.model('modelUrl', urlSchema)

module.exports = modelUrl