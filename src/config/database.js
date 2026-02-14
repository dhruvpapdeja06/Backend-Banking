// setup the DB 

const mongoose = require('mongoose');



function connectTODB(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log("Sever is connected to DB");
    }).catch((error)=>{
        console.log("DB is Down");
    })
}

module.exports = connectTODB;