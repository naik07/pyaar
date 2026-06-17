const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const userRoutes = require("./routes/userRoutes");
app.use("/api/users", userRoutes);
const anniversaryRoutes =
require("./routes/anniversaryRoutes");
app.use(
  "/api/anniversaries",
  anniversaryRoutes
);

const letterRoutes =
require("./routes/letterRoutes");

const memoryRoutes =
require("./routes/memoryRoutes");

app.use("/api/letters",
letterRoutes);

app.use("/api/memories",
memoryRoutes);

const app = express();

app.use(cors());
app.use(express.json());

async function saveLetter(){

await fetch(
"http://localhost:5000/api/letters",
{
method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify({

title:"My Love",

message:"I Love You Forever ❤️",

unlockDate:"2027-02-14"

})
});

alert("Letter Saved ❤️");
}

async function getLetters(){

const res =
await fetch(
"http://localhost:5000/api/letters"
);

const data =
await res.json();

console.log(data);

}

mongoose.connect(process.env.MONGO_URI)
.then(()=>{
console.log("MongoDB Connected");
})
.catch(err=>{
console.log(err);
});

app.get("/",(req,res)=>{
res.send("Love Website Backend Running ❤️");
});

app.listen(5000,()=>{
console.log("Server running on port 5000");
});