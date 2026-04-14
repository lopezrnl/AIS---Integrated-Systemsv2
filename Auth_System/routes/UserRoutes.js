const UserController = require('../controllers/UserController.js');
const express = require('express');

const userRoutes = express.Router();

userRoutes.post('/register', UserController.register);
userRoutes.post('/login', UserController.login);



module.exports = userRoutes;