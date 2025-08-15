const mongoose = require('mongoose')
const url = process.env.DATABASE

mongoose.connect(url)
.then(()=>console.log('DB connected'))
.catch((err)=>console.log(err))

module.exports = mongoose