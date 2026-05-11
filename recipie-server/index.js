// loads .env file contents into process.env by default
require('dotenv').config()
// express
const express = require('express')
const cors = require('cors')
require('./connection/db')
const router = require('./routes/router')

const recipeHubServer = express()

recipeHubServer.use(cors())
recipeHubServer.use(express.json())
recipeHubServer.use(router)

const PORT = 4000

recipeHubServer.listen(PORT,()=>{
    console.log(`recipie server started running at PORT: ${PORT}`);
})

recipeHubServer.get('/',(req,res)=>{
    res.status(200).send("<h1 style=color:red >recipeHubServer started running succefully...</h1>")
})