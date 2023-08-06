const mongoose = require('mongoose')

const documentShareSchema = new mongoose.Schema({
	document: {
		type: mongoose.Types.ObjectId,
		required: true,
	},
	doctor: {
		type: mongoose.Types.ObjectId,
		required: true,
	},
	meeting: {
		type: mongoose.Types.ObjectId,
		required: true,
	},
	patient: {
		type: mongoose.Types.ObjectId,
		required: true,
	},
})

module.exports = mongoose.model('documentshare', documentShareSchema)
