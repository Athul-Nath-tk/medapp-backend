var express = require('express')
var bcrypt = require('bcrypt')
var jwt = require('jsonwebtoken')
var PatientModel = require('../../../../models/patient')

const router = express.Router()

router.post('/signup', async(req, res) => {
	try {
		const user = new PatientModel({
			name: req.body.name,
			email: req.body.email,
			phone: req.body.phone,
			password: await bcrypt.hash(req.body.password, 8),
			dob: req.body.dob,
			gender: req.body.gender,
		})
		try {
			const savedData = await user.save();
			const token = jwt.sign({ id: savedData._id, type: 'patient' }, process.env.API_SECRET, { expiresIn: 2592000 })
			res.status(200).json({ token, name: req.body.name, email: req.body.email, phone: req.body.phone, dob: req.body.dob, gender: req.body.gender })
		} catch (error) {
			res.status(500).json({message: error.message})
		}
	} catch (error) {
		res.status(400).json({message: error.message})
	}
})

router.post('/login', async(req, res) => {
	try {
		const user = await PatientModel.findOne({ username: req.body.phone })
		if(!user) {
			return res.status(404).end()
		}
		const pass = await bcrypt.compare(req.body.password, user.password)
		if(!pass) {
			return res.status(404).end()
		}
		const token = jwt.sign({ id: user._id, type: 'patient' }, process.env.API_SECRET, { expiresIn: 2592000 })
		res.status(200).json({ token, name: user.name, email: user.email, phone: user.phone, gender: user.gender, dob: user.dob })
	} catch (error) {
		res.status(500).json({message: error.message})
	}
})

module.exports = router;
