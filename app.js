const express = require('express')
const connectDB = require('./config/db')
const mongoose = require('mongoose')
const userRoutes = require('./routes/userRoutes')

const app = express();

// app.use(express.static("public"))

app.use(express.json())

connectDB()

app.use('/user', userRoutes)

app.get('/', (req, res) => {
    console.log('Received')

    res.status(500).json({ Name: "John Danushan", Place: "Jaffna" })
})


app.listen(5000, () => {
    console.log('Server is running')
})

// MVC Model View Controller