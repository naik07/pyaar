const mongoose = require("mongoose");

const LetterSchema = new mongoose.Schema({

title:String,

message:String,

unlockDate:Date

},
{
timestamps:true
});

module.exports =
mongoose.model("Letter",LetterSchema);