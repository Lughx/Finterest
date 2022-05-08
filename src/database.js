const mongoose = require("mongoose")

//console.log(process.env.MONGODB_CONNECT)

mongoose.connect(process.env.MONGODB_CONNECT, {
    useNewUrlParser: true
}).then(db => console.log("db is connected")).catch(err => console.error(err))