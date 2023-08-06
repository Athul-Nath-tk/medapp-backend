const router = require('express').Router()
const { parseDoctorToken, parsePatientToken } = require('../../middlewares/authJWT')
const meetingModel = require('../../models/meeting')
const doctorModel = require('../../models/doctor')
const documentShareModel = require('../../models/documentshare')

const connectedDoctors = {};
const waitingPatients = {};
const connectedPatients = {};

router.ws('/', (ws, req) => {
	ws.on('message', async(msg) => {
		msg = JSON.parse(msg)
		let doctor, patient;
		switch(msg.type) {
			case 'doctor_connect':
				doctor = await parseDoctorToken(msg.auth)
				if(!doctor) return ws.send(JSON.stringify({ error: 'no auth' }))
				connectedDoctors[doctor.username] = {ws, publicKey: msg.publicKey};
				break;
			case 'patient_connect':
				patient = await parsePatientToken(msg.auth)
				if(!patient) return ws.send(JSON.stringify({error: 'no auth'}))
				if(!connectedDoctors[msg.doctor]) return ws.send(JSON.stringify({error: 'timeout'}))
				connectedDoctors[msg.doctor].ws.send(JSON.stringify({type: 'patient_connect', patient: patient._id, patientname: patient.name}))
				waitingPatients[patient._id] = {doctor: msg.doctor, ws}
				break;
			case 'patient_connect_accept':
				doctor = await parseDoctorToken(msg.auth)
				if(!doctor) return ws.send(JSON.stringify({error: 'no auth'}))
				if(waitingPatients[msg.patient].doctor===doctor.username) {
					const meeting = new meetingModel({doctor: doctor._id, patient: msg.patient})
					await meeting.save()
					ws.send(JSON.stringify({ meeting: meeting._id, type: 'patient_connect_create' }))
					waitingPatients[msg.patient].ws.send(JSON.stringify({type: 'patient_connect_accept', doctor: doctor.username, meeting: meeting._id, profile: doctor, success: true, publicKey: connectedDoctors[doctor.username].publicKey}))
					connectedPatients[msg.patient] = {doctor: doctor.username, ws: waitingPatients[msg.patient].ws, meeting: meeting._id}
					delete waitingPatients[msg.patient]
				} else ws.send(JSON.stringify({ error: 'timeout' }))
				break;
			case 'patient_connect_close':
				patient = await parsePatientToken(msg.auth)
				doctor = await parseDoctorToken(msg.auth)
				if(!patient && !doctor) return ws.send(JSON.stringify({error: 'no auth'}))
				if(patient) {
					connectedDoctors[msg.doctor].ws.send(JSON.stringify({ type: 'patient_connect_close', patient: patient._id }))
					delete connectedPatients[patient._id]
				} else {
					connectedPatients[msg.patient].ws.send(JSON.stringify({ type: 'patient_connect_close', doctor: doctor.username }))
					delete connectedPatients[msg.patient]
				}
				break;
			case 'patient_share':
				patient = await parsePatientToken(msg.auth)
				if(!patient) return ws.send(JSON.stringify({error: 'no auth'}))
				doctor = (await doctorModel.find({username: msg.doctor}))[0]
				for(let doc of msg.documents) {
					const docshare = new documentShareModel({
						doctor: doctor._id,
						patient: patient._id,
						meeting: msg.meeting,
						document: doc,
					})
					await docshare.save()
				}
				connectedDoctors[msg.doctor].ws.send(JSON.stringify({ type: 'patient_share', patient: patient._id, meeting: msg.meeting, documents: msg.documents }))
				break;
			default:
				ws.send(JSON.stringify({ error: 'unknown type '+msg.type }))
		}
	})
})
module.exports = router
