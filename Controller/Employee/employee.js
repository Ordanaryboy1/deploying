const { response} = require('express');
const jwt = require('jsonwebtoken');

const connection = require('../../Model/db');

const secretKey = "Bhuula";
const options = { expiresIn: "1d" };

const token = jwt.sign({ id: 77, name: "Vikas" }, secretKey, options);
const getToken = () => token;

const getAll = (req, res) => {
    connection.query("SELECT * FROM employee", (err, results) => {
        if (err) res.send("Database error");
        else res.send(results);
    });
};


const post = (req, res) => {
    const filename = req.file.filename;
    const{id, name, contact} = req.body;
    const data = {
      id: id,
      name: name,
      contact:contact,
        image: filename
    };


  const query = `INSERT INTO employee SET ?`
  connection.query(query, data, (err , result) => {
    if(err){
       return res.send({Error: err.sqlMessage}) 

       
    }
       return res.send({Status: 200, Responses: result.response})
  })

};



const put = (req, res) => {
    const id = req.params.id;
    const { name, contact, image } = req.body;
    const q = "UPDATE employee SET name=?, contact=?, image=? WHERE id=?";
    connection.query(q, [name, contact, image, id], (err) => {
        if (err) res.send("Update failed");
        else res.send("Updated");
    });
};

const patch = (req, res) => {
    const id = req.params.id;
    const { name, contact, image } = req.body;
    const fields = [];
    const values = [];

    if (name) { fields.push("name=?"); values.push(name); }
    if (contact) { fields.push("contact=?"); values.push(contact); }
    if (image) { fields.push("image=?"); values.push(image); }

    if (fields.length === 0) return res.send("Nothing to update");

    const q = `UPDATE employee SET ${fields.join(", ")} WHERE id=?`;
    values.push(id);

    connection.query(q, values, (err) => {
        if (err) res.send("Patch failed");
        else res.send("Patched");
    });
};

const del = (req, res) => {
    const id = req.params.id;
    connection.query("DELETE FROM employee WHERE id=?", [id], (err) => {
        if (err) res.send("Delete failed");
        else res.send("Deleted");
    });
};

module.exports = { getAll, post, put, patch, del, getToken, secretKey };

