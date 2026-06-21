const mongoose =  require("mongoose");


const bltSchema =  new mongoose.Schema({
    authToken:{
        type:String
    }
})

const bltModel = mongoose.model("black-list-tokens", bltSchema)

module.exports = bltModel;