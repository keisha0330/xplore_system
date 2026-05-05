const express = require("express");
const app = express();
const path = require('path');
const PageRoutes = require('./routes/pages');

app.use(express.static(path.join(__dirname, 'public')));
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');
const { create } = require("domain");
const { error } = require("console");

app.use(bodyParser.json());
app.use(cors());



// connect my sql without selecting database
const connection = mysql.createConnection({
     host: 'localhost',
     user:'root',
     password: "",
});

// connect
 connection.connect((err) => {

if(err){
     console.error('connection failed', err);
     return;
}

console.log('connected to the database')
     
//create a database if none exist 
connection.query(`CREATE DATABASE IF NOT EXISTS xplorestudents`,(err) => {

if(err) throw err;
console.log('database ready')

// use the database 
connection.query('USE xplorestudents', (err) => {

if(err) throw err;

// create table if not exist
const createTableQuery = `CREATE TABLE IF NOT EXISTS students_table(id INT AUTO_INCREMENT PRIMARY KEY, Username VARCHAR(100),Phonenumber VARCHAR(30),Email VARCHAR(100), Registrationnumber VARCHAR(30),  Create_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP)`;
connection.query(createTableQuery, (err) => {
     if(err) throw err;
     console.log('table created')
});
});
});
});

  


app.use(PageRoutes);



app.post("/registration",(req,res) => {

   
     const {name, phonenumber, email,  registrationnumber } = req.body;

     if(!name|| !phonenumber|| !email || !registrationnumber){

          return res.status(400).json({error:"Fill all the fields"});
     }

     const regQuery = `INSERT INTO students_table (Username, Phonenumber, Email, Registrationnumber) 
     VALUES(?, ?, ?, ?)`;

     connection.query(regQuery, [name, phonenumber, email, registrationnumber],(err,result) => {

          if(err){
               console.error(err);

               return res.status(500).json({error:"registration failed please try again"});
          }

          res.json({message: "registration successfull"});

     });

});

// app.get('/', (req, res) =>{
//   res.send('server is running');   
// });

app.listen(3000, () => {
     console.log('server is running at port 3000');
});