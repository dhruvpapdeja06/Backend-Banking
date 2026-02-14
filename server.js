
//  start the server 
require('dotenv').config()
const app = require("./src/app")

const connectTODB = require('./src/config/database')

connectTODB();


// server is running on port No - 3000

app.listen(3000,()=>{
    console.log("Server is running on Port: 3000")
})