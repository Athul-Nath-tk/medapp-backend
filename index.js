require('dotenv').config()
const express = require('express')
const mongoose = require('mongoose')
const bodyParser = require('body-parser')
const cors = require('cors')

mongoose.connect('mongodb://127.0.0.1:27017/minipro')
const database = mongoose.connection

database.on('error', err => {
	console.error(err);
})
database.once('connected', () => {
	console.log('Database connected')
})

const app = express()
require('express-ws')(app)
const routes = require('./routes')

app.use(bodyParser.json({limit: '10mb'}))
app.use(cors({ origin: '*' }))

app.use(routes)
app.use('/files', express.static('files'))

app.listen(process.env.PORT, () => {
	console.log(`MedApp listening on port ${process.env.PORT}.`)
})
