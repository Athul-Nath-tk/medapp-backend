const express = require('express')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const DoctorModel = require('../../../../models/doctor')

const router = express.Router()

router.post('/login', async(req, res) => {
	try {
		const doc = await DoctorModel.findOne({ username: req.body.username })
		if(!doc) {
			return res.status(404).end()
		}
		const compare = await bcrypt.compare(req.body.password, doc.password)
		if(compare) {
			const token = jwt.sign({ id: doc._id, type: 'doctor' }, process.env.API_SECRET, { expiresIn: 2592000 })
			res.status(200).json({ token, ...doc.toObject() })
		} else {
			return res.status(404).end()
		}
	} catch (error) {
		res.status(500).json({message: error.message})
	}
})

module.exports = router;
