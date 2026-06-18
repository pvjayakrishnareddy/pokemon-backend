const {fetchPokemon,getall,getbyid} = require("../controller/productController")
const express = require("express")
const router = express.Router()

router.post("/pokemon",fetchPokemon)

router.get("/pokemon",getall)

router.get("/pokemon/:id",getbyid)

module.exports = router