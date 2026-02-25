const express = require('express')
const app =  express()
const dotenv = require('dotenv')
dotenv.config();
const connectToDB = require("./src/config/db")



PORT=process.env.PORT || 3000


connectToDB()






app.listen(PORT,()=>{
    console.log(`Server is running in ${PORT}`);
})