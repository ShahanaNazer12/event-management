const mongoose = require("mongoose")

const db = () =>{
    mongoose.connect(process.env.DB_URI)
    .then((data)=>console.log(`database is connected with ${data.connection.host}`))
    .catch((err)=>console.log(err))

}

module.exports = db