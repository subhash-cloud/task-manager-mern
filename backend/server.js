const express = require("express");
const mongoose=require("mongoose");
const cors=require('cors')
require("dotenv").config();
const taskRouter=require("./routes/route");
const DB_URI= "mongodb://127.0.0.1:27017"

const app = express();

const corsOption={
   origin:["http://localhost:3001","http://localhost:3000"],
   optionsSuccessStatus: 200,
    credentials: true
}
app.use(cors(corsOption));

 const PORT=3000;
//connection at mongodb server


 try{
  mongoose.connect(DB_URI);
  console.log('mongodb server is runing at '+ ""+ DB_URI)
 }catch(error){
    console.log(error);
 }



app.use(express.json());

app.use("/api/tasks", taskRouter);

app.listen(PORT, () => {
  console.log("server is listening at port" + " " +PORT);
});
