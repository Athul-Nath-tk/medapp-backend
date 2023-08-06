var express = require('express')
var PatientModel = require('../../../../models/patient')
var { requireDoctorToken } = require('../../../../middlewares/authJWT')

const router = express.Router()

router.get('/:id', requireDoctorToken, async(req, res) => {
	try {
		const { password, ...patient } = (await PatientModel.findOne({ _id: req.params.id })).toObject()
		if(!patient) {
			return res.status(404).end()
		}
		res.status(200).json(patient)
	} catch (error) {
		res.status(500).json({message: error.message})
	}
})

module.exports = router;
