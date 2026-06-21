
const mongoose = require("mongoose")

const authSchema = new mongoose.Schema({
    username:{
        type: String,
        require: true,
        unique: [true, "username already used..."]
    },
    email:{
        type: String,
        require: true,
        unique : [true, "email already used..."]
    },
    password:{
        type: String,
    }
})

const authModel = mongoose.model("auth-users", authSchema)

module.exports = authModel;