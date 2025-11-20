const mongoose=require("mongoose");

const schema=  new mongoose.Schema({
    title:{type:String , minLength:6},
    description:{type:String},
    status:{type:String},
    updatedAt:{type:Date}

}, {timestamps:true}

);

const Model=mongoose.model("Model", schema);

module.exports=Model;