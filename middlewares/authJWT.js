var jwt = require('jsonwebtoken')
const DoctorModel = require('../models/doctor')
const PatientModel = require('../models/patient')

const parseToken = (authorization) => new Promise((resolve, reject) => {
	if(authorization && authorization.split(' ')[0] == "Bearer") {
		jwt.verify(authorization.split(' ')[1], process.env.API_SECRET, (err, decoded) => {
			if(err) {
				if(err.name==="TokenExpiredError")
					reject(new Error("Authentication Expired"))
				else if(err.name==="JsonWebTokenError")
					reject(new Error("Invalid authentication token"))
				else
					reject(new Error(''))
			} else resolve(decoded)
		})
	} else {
		reject(new Error("Authentication required"))
	}
})

exports.requireDoctorToken = async(req, res, next) => {
	try {
		const decoded = await parseToken(req.headers?.authorization)
		if(decoded.type==="doctor") {
			try {
				const user = await DoctorModel.findOne({ _id: decoded.id })
				if(!user) res.status(401).send({ message: "The doctor account does not exist anymore" })
				else {
					req.user = {
						username: user.username,
						name: user.name,
						phone: user.phone,
						url: user.url,
						dp: user.dp,
						designation: user.designation,
						qualification: user.qualification,
						bio: user.bio,
						speciality: user.speciality
					}
					next()
				}
			} catch (error) {
				res.status(500).end()
			}
		} else throw "Invalid token: Authenticate using a doctor account"
	} catch (error) {
		res.status(401).json({ message: error.message })
	}
}
exports.requirePatientToken = async(req, res, next) => {
	try {
		const decoded = await parseToken(req.headers?.authorization)
		if(decoded.type==="doctor") {
			try {
				const user = await PatientModel.findOne({ _id: decoded.id })
				if(!user) res.status(401).send({ message: "The patient account does not exist anymore" })
				else {
					req.user = {
						name: user.name,
						phone: user.phone,
						email: user.email,
						dob: user.dob,
						gender: user.gender,
						createdAt: user.createdAt
					}
					next()
				}
			} catch (error) {
				res.status(500).end()
			}
		} else throw "Invalid token: Authenticate using a doctor account"
	} catch (error) {
		res.status(401).json({ message: error.message })
	}
}
