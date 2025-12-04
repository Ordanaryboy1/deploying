const { response} = require('express');
const connection = require('../../Model/db')
const jwt = require('jsonwebtoken')
const bcrypt = require('bcrypt');


const Signup = async (req, res) => {
    const {id, email,password } = req.body;
    const query = "SELECT * FROM user WHERE id = ?";
    const query1 = "INSERT INTO user SET ?";
    const salt =  await bcrypt.genSalt(10);
    const pass =  await bcrypt.hash(password, salt);
    const data1 = {
        id,
        email,
        password: pass,
        
    };
    connection.query(query, id, (err, result) => {
        if(result.length){
            return res.send({message: "id already exist"});
        }
        connection.query(query1, data1, (err, result) => {
            if(err){
                return res.send({Error: err.sqlMessage});
            }
            return res.send({Status : 200, Response: result})
        });
    });
}

const Login= async(req, res) =>{
    console.log(req.body)
    const sql = "SELECT * FROM user WHERE id = ?";
    connection.query(sql, [req.body.id], (err, data) => {
      if(err) return res.json({Error: 'Login error in server'})  
      if(data.length > 0) {
        bcrypt.compare(req.body.password.toString(),data[0].password, (err, response) =>{
            if(err) return res.json({Error: 'Password compare error'})
              if(response){
                const userid = data[0].userid;
                const username = data[0].username;
                const token = jwt.sign({userid, username}, "Tarun Singh", {expiresIn: '1d'});
                return res.json({Status: "Success", token})
              }else{
                return res.json({Error : "Password not matched"})
              }   
        })
      }else{
        return res.json({Error: "no id existed"})
      }

    })
}

const getUser= (req, res) => {
    let query = 'SELECT * FROM user';
    connection.query(query, function(error, result){
        if(error){
            console.log("Error..", error.sqlMessage);
        }
        else{
            res.send(result);
        }
    })
};



module.exports = {Signup, Login, getUser};