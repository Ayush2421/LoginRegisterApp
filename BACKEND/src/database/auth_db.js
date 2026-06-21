const mongoose = require("mongoose");


async function connectDB(){
    try{
        await mongoose.connect(process.env.MONGOOSE_URI)
        console.log("Connected to auth_db");
    }
    catch(err){
        console.log(`error to connect with auth_db : ${err}`)
    }
}

module.exports= connectDB;