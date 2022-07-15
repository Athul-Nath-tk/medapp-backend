const router = require('express').Router()
const doctor = require('./doctor')
const patient = require('./patient')

router.use('/doctor', doctor)
router.use('/patient', patient)

module.exports = router;
