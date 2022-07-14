require('dotenv').config()
const express = require('express')
const app = express()

app.get('/', (req, res) => {
	res.send('MedApp (Under Construction)')
})

app.listen(process.env.PORT, () => {
	console.log(`MedApp listening on port ${process.env.PORT}.`)
})
