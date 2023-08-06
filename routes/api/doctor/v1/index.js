const router = require('express').Router();

const auth = require('./auth')
const profile = require('./profile')
const patient = require('./patient')
const document = require('./document')

router.use('/auth', auth)
router.use('/profile', profile)
router.use('/patient', patient)
router.use('/document', document)

module.exports = router
