const mongoose = require("mongoose");

const AnniversarySchema = new mongoose.Schema({

date:Date,

note:String

});

module.exports =
mongoose.model("Anniversary",AnniversarySchema);