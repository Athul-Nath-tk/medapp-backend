const mongoose = require('mongoose')

const patientSchema = new mongoose.Schema({
	email: {
		type: String,
		required: true,
		unique: true
	},
	password: {
		type: String,
		required: true
	},
	name: {
		type: String,
		required: true
	},
	phone: {
		type: String,
		required: true
	},
	gender: {
		type: String,
		required: true,
	},
	dob: {
		type: Number,
		required: true,
	},
	createdAt: {
		type: Date,
		default: Date.now
	}
})

module.exports = mongoose.model('patient', patientSchema)
