

const express = require("express");
const path = require('path');
const { app_port } = require('./config');
const mysql = require('mysql2');
const bodyParser = require('body-parser');
const cors = require('cors');
const { create } = require("domain");
const { error } = require("console");

// routes
const PageRoutes = require('./routes/pages');
const regRoutes = require('./routes/registration');
const router = require("./routes/pages");
const loginRoutes = require('./routes/login');

const app = express();
const server = require('http').createServer(app);

// Middleware
app.use(bodyParser.json());
app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

  


app.use(PageRoutes);
app.use(regRoutes);
app.use(loginRoutes);





// app.get('/', (req, res) =>{
//   res.send('server is running');   
// });

app.listen(app_port, () => {
     console.log(`server is running on port${app_port}`);
});

