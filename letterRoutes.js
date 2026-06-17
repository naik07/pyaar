const express = require("express");

const router = express.Router();

const Letter =
require("../models/Letter");

router.post("/",async(req,res)=>{

try{

const letter =
await Letter.create(req.body);

res.status(201).json(letter);

}catch(err){

res.status(500).json(err);

}
});

router.get("/",async(req,res)=>{

const letters =
await Letter.find();

res.json(letters);

});

module.exports = router;