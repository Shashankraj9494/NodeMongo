// const express = require("express")
// const dotEnv = require('dotenv')
// const { MongoClient } = require('mongodb')

// const app = express()

// dotEnv.config()

// MongoClient.connect(process.env.Mongo_url)
// .then(()=>{
//     console.log("MongoDb Connected Succesfully")
// })
// .catch((Error)=>{
//     console.log("error",Error)
// })

// const port = 5000

// app.listen(port,()=>{
//     console.log(`${port} Server started succesfully`)
// })


// const express = require("express")
// const dotEnv = require("dotenv")
// const { MongoClient } = require("mongodb")

// const app = express()

// const PORT = 6000

// dotEnv.config()

// MongoClient.connect(process.env.Mongo_url)
// .then(()=>{
//     console.log("MongoDB is connected and running succesfully")
// })
// .catch((Error)=>{
//     console.log("Error is ",Error)
// })

// app.listen(PORT,()=>{
//     console.log(`${PORT} server started succesfully`)
// })

// const express = require("express")
// const dotEnv = require("dotenv")
// const {MongoClient} = require("mongodb")
// const Port = 8000

// const app = express()

// dotEnv.config()

// MongoClient.connect(process.env.Mongo_url)
// .then(()=>{
//     console.log("MongoDB is started and connected succesfully")
// })
// .catch((error)=>{
//     console.log("error is ",error)
// })

// app.get('/apple',(req,res)=>{
//     res.send("<h1>shashank</h1>")
// })

// app.listen(Port,()=>{
//     console.log(`${Port} sever is started succesfully`)
// })

// const express = require('express')
// const dotenv = require('dotenv')
// const app = express()
// const {MongoClient} = require('mongodb')
// const PORT = 3500

// dotenv.config();

// MongoClient.connect(process.env.Mongo_url)
// .then(()=>{
//     console.log("MongoDB is connected succesfully")
// })
// .catch((Error)=>{
//     console.log(`Error is ${Error}`)
// })


// app.get('/ballon',(req,res)=>{
//     res.send("<h1>She has big ballons")
// })

// app.listen(PORT,()=>{
//     console.log(`Server is started and running succesfully at ${PORT}`)
// })