const Pokemon = require("../models/Pokemon")
const axios = require("axios")

exports.fetchPokemon = async (req,res)=>{
try{
 const response = await axios.get(`https://pokeapi.co/api/v2/pokemon/${req.params.id || req.body.name}`)
 const data = response.data
 
 const pokemon = await Pokemon.findOneAndUpdate(
    {id: data.id},
    {
        name: data.name,
        id: data.id,
        types: data.types.map(t => t.type.name),
        height: data.height,
        weight: data.weight,
        abilities: data.abilities.map(a => a.ability.name),
        stats: data.stats.map(s => ({name: s.stat.name, value: s.base_stat})),
        sprites: data.sprites
    },
    {upsert: true, new: true}
 )

 res.status(201).json({
    message: "pokemon FOUND",
    pokemon
 })

}catch(err){
res.status(500).json({
    message: err.message
 })
}
}

exports.getall = async (req,res)=>{
    
    try{
        const pokemon = await Pokemon.find()
        res.status(201).json({
    message: "details",
    pokemon
 })

    }catch(err){
res.status(500).json({
    message: err.message
 })
}
}

exports.getbyid = async (req,res)=>{
    
    try{
        const pokemon = await Pokemon.findOne({id: req.params.id})

        res.status(201).json({
    message: "Details of pokemon",
    pokemon
 })

    }catch(err){
res.status(500).json({
    message: err.message
 })
}
}