const express = require('express')
const app = express()
const Pokemon = require('./models/Pokemon')
const connectdb = require('./config/db')
const pokemonRoute = require("./router/pokemonRoute")

app.use(express.json())

connectdb()

app.use("/api/v1",pokemonRoute)

app.get("/",(req,res)=>{
   res.send("server is working ")
})

app.listen(3004,()=>{
    console.log("server .started")
})