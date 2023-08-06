const mongoose = require('mongoose')

const meetingSchema = new mongoose.Schema({
	doctor: {
		type: mongoose.Types.ObjectId,
		required: true,
	},
	patient: {
		type: mongoose.Types.ObjectId,
		required: true,
	},
})

module.exports = mongoose.model('meeting', meetingSchema)
