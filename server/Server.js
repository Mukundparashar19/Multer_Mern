const express = require('express')
const cors = require('cors')
require('dotenv').config()
require('./database/connection')
const port = process.env.PORT || 8000
const myapp = express()

// routes
const myroute = require('./routing/route')


// middleware setup 
myapp.use(cors())
myapp.use(express.json())
myapp.use(myroute)
myapp.use('/images',express.static('public/images')) // access the image file

myapp.listen(port,()=>{
   console.log( `server running at ${port}`)
})