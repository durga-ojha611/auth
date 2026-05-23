const mongoose = require('mongoose');
const dotenv = require('dotenv');


const express = require('express');
const app = express();

// Middleware to parse JSON requests
app.use(express.json());


// Connect to MongoDB


app.listen(3000, () => {
    console.log('Server is running on port 3000');
})