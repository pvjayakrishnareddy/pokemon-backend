const mongoose = require("mongoose")

const connectDb = async()=>{
    try{
       await mongoose.connect("mongodb+srv://jayakrishna:<Jayakrishna@2005>@cluster0.prigfoj.mongodb.net/?appName=Cluster0")
         console.log("db connected")

    }catch(err){
        console.log(err)
    }
}

module.exports = connectDb;