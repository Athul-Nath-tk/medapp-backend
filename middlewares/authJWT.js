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





exports.parseDoctorToken = async(token) => {
	try {
		const decoded = await parseToken(token)
		if(decoded.type==="doctor") {
			const user = await DoctorModel.findOne({ _id: decoded.id })
			if(!user) return false;
			else {
				return {
					_id: decoded.id,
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
			}
		} else return false;
	} catch (e) {
		return false;
		console.error(e);
	}
}

exports.requireDoctorToken = async(req, res, next) => {
	try {
		const doctor = await exports.parseDoctorToken(req.headers?.authorization);
		if(!doctor) res.status(401).end();
		else {
			req.user = doctor;
			next()
		}
	} catch (e) {
		res.status(500).end()
		console.error(e)
	}
}





exports.parsePatientToken = async(token) => {
	try {
		const decoded = await parseToken(token)
		if(decoded.type==="patient") {
			const user = await PatientModel.findOne({ _id: decoded.id })
			if(!user) return false;
			else {
				return {
					_id: decoded.id,
					name: user.name,
					phone: user.phone,
					email: user.email,
					dob: user.dob,
					gender: user.gender,
					createdAt: user.createdAt
				}
			}
		} else return false;
	} catch (e) {
		return false;
		console.error(e);
	}
}

exports.requirePatientToken = async(req, res, next) => {
	try {
		const patient = await exports.parsePatientToken(req.headers?.authorization);
		if(!patient) res.status(401).end();
		else {
			req.user = patient;
			next()
		}
	} catch (e) {
		res.status(500).end()
		console.warn(e)
	}
}
