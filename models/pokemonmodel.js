const mongoose = require("mongoose")

const Pokemonschema = new mongoose.Schema({

    name:{
        type:String
    },
    id:{
        type:Number
    },
    types:{
        type:[String]
    },
    height:{
        type:Number
    },
    weight:{
        type:Number
    },
    abilities:{
        type:[String]
    },
    stats:{
        type:[{
            name:String,
            value:Number
        }]
    },
    sprites:{
        type:Object
    }

})

module.exports = mongoose.model("Pokemon",Pokemonschema)