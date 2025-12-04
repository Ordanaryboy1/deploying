const express = require('express');
const cors = require('cors');
const swaggerJsdoc = require('swagger-jsdoc');
const swaggerUi = require('swagger-ui-express');

const app = express();
const port = 5000;

app.use(cors());
const multer = require('multer');

app.use(express.json());


const options = {
  definition: {
    openapi: '3.0.0',
    info: {
      title: 'User Authentication API',
      version: '1.0.0',
      description: 'Signup and Login API using Express and Swagger',
    },
    servers: [
      {
        url: 'http://localhost:5000',
      },
    ],
  },
  apis: ['./Routes/User/user.js'], 
  apis: ['./Routes/employee/employee.js'],
};

app.use('/testing', swaggerUi.serve, swaggerUi.setup(swaggerJsdoc(options)));
app.listen(port, () =>{
console.log(`server is running on ${port} port`);
});


const router = require('./Routes/User/user');
app.use('/', router);

const employeeRoutes = require('./Routes/Employee/employee');
app.use('/', employeeRoutes);



 




// app.post('/uploadmulti', upload.array('images', 2), (req, res) => {
//     const values = req.files.map(file => [file.filename]);
//     const query = "INSERT INTO multerimage (imagemulti) VALUES ?";

//     connection.query(query, [values], (err, result) => {
//         if (err){
//             return res.send({ Error: err.sqlMessage });
        
//         }

//         res.send({ Status: 200,  Result: result });
//     });
// });




app.listen(port, () => {
  console.log(`Server is running at http://localhost:${port}`);
  
});
