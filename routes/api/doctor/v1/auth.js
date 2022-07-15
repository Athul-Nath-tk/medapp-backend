var express = require('express')
var bcrypt = require('bcrypt')
var jwt = require('jsonwebtoken')
var DoctorModel = require('../../../../models/doctor')

const router = express.Router()

router.post('/login', async(req, res) => {
	try {
		const user = await DoctorModel.findOne({ username: req.body.username })
		if(!user) {
			return res.status(404).end()
		}
		const pass = await bcrypt.compare(req.body.password, user.password)
		if(!pass) {
			return res.status(404).end()
		}
		const accessToken = jwt.sign({ id: user._id, type: 'doctor' }, process.env.API_SECRET, { expiresIn: 2592000 })
		res.status(200).json({ accessToken })
	} catch (error) {
		res.status(500).json({message: error.message})
	}
})

module.exports = router;
