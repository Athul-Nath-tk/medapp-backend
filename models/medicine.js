const mongoose = require('mongoose')

const medicineSchema = new mongoose.Schema({
	name: {
		required: true,
		type: String,
	},
	scheme: {
		required: true,
		type: String,
	},
})

module.exports = mongoose.model('medicine', medicineSchema)
