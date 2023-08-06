const mongoose = require('mongoose')

const documentSchema = new mongoose.Schema({
	filename: {
		unique: true,
		required: true,
		type: String,
	},
	name: {
		required: true,
		type: String,
	},
	createdAt: {
		type: Date,
		default: Date.now,
	},
	mimetype: {
		type: String,
		required: true,
		enum: ['image/jpeg', 'image/png', 'application/pdf'],
	},
	patient: {
		type: mongoose.Types.ObjectId,
		required: true,
	},
	folder: {
		type: mongoose.Types.ObjectId,
		required: true,
	},
	iv: {
		type: String,
	}
})

module.exports = mongoose.model('document', documentSchema)
