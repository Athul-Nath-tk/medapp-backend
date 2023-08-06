const router = require('express').Router()
const mongoose = require('mongoose')

const DocumentModel = require('../../../../models/document')
const { requireDoctorToken } = require('../../../../middlewares/authJWT')

router.get('/:patient', requireDoctorToken, async(req, res) => {
	try {
		const list = await DocumentModel.find({ patient: mongoose.Types.ObjectId(req.params.patient) })
		res.status(200).json({ list })
	} catch (error) {
		res.status(500).json({ message: error.message })
	}
})
router.post('/:patient', requireDoctorToken, async(req, res) => {
	try {
		const list = await DocumentModel.find({ patient: mongoose.Types.ObjectId(req.params.patient), _id: {$in: req.body.documents} })
		res.status(200).json({ list })
	} catch (error) {
		res.status(500).json({ message: error.message })
		console.error(error)
	}
})

module.exports = router
