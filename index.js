require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const bodyParser = require('body-parser')
const routes = require('./routes')

mongoose.connect('mongodb://127.0.0.1:27017')
const database = mongoose.connection

database.on('error', err => {
	console.error(err);
})
database.once('connected', () => {
	console.log('Database connected')
})



const app = express()

app.use(bodyParser.json())
app.use(bodyParser.urlencoded({ extended: true }))

app.use(routes)
app.get('/', (req, res) => {
	res.send('MedApp (Under Construction)')
})

app.listen(process.env.PORT, () => {
	console.log(`MedApp listening on port ${process.env.PORT}.`)
})
