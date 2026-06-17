const mongoose = require("mongoose");

const MemorySchema = new mongoose.Schema({

image:{
type:String
},

caption:{
type:String
}

});

module.exports =
mongoose.model("Memory",MemorySchema);