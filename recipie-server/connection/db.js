const mongoose = require('mongoose')

const db_string = process.env.db_string

mongoose.connect(db_string).then((res)=>{
    console.log("mongo DB connected successfully");
    
}).catch((err)=>{
    console.log("connection to mongoDB failed");
    console.log(err);
    
})