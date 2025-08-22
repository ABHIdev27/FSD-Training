const mongoose = require('mongoose')

const URI = 'mongodb://localhost:27017/Practice' 

mongoose.connect(URI).then(()=>{
    console.log('Connected to MongoDB')
}).catch((err)=>{
    console.log(" Error connecting to MongoDB"+err)
})

module.exports = mongoose