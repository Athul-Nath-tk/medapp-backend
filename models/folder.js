const mongoose = require('mongoose')

const folderSchema = new mongoose.Schema({
	name: {
		required: true,
		type: String,
	},
	createdAt: {
		type: Date,
		default: Date.now,
	},
	patient: {
		type: mongoose.Types.ObjectId,
		required: true,
	},
})

module.exports = mongoose.model('folder', folderSchema)
