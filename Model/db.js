const mysql = require('mysql2');

const connection = mysql.createConnection({
    host: "localhost",
    user:"root",
    port: 3306,
    password:"T@run123",
    database: "task"
})

connection.connect(function(err){
    if(err){
      console.log('Error...', err)
    }
    else{
        console.log("Connected...");
    }
})
module.exports = connection;