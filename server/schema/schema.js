const mongoose = require('mongoose')
const datapattern = mongoose.Schema({
    name:String,
    photo:String
})

const mySchemaType = mongoose.model('ph',datapattern)

module.exports = mySchemaType