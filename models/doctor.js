const mongoose = require('mongoose')

const doctorSchema = new mongoose.Schema({
	name: {
		type: String,
		required: true
	},
	username: {
		type: String,
		unique: [true, "Username already exists"],
	},
	password: {
		type: String,
	},
	phone: String,
	url: String,
	dp: String,
	designation: String,
	qualification: String,
	bio: String,
	speciality: String
})

module.exports = mongoose.model('doctor', doctorSchema)
