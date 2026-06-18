const express = require("express");
const path = require('path');
const router = express.Router();


router.get('/', (req,res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'home.html'));
});


router.get('/home', (req,res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'home.html'));
});

router.get('/login', (req,res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'login.html'));
});


router.get('/registration', (req,res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'registration.html'));
});

router.get('/dashboard', (req,res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'dashboard.html'));
});

router.get('/image', (req,res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'image.html'));
});

router.get('/dashboard2', (req,res) => {
    res.sendFile(path.join(__dirname, '..', 'public', 'dashboard2.html'));
});



module.exports = router;