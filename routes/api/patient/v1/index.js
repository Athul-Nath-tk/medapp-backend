const router = require('express').Router()
const auth = require('./auth')
const profile = require('./profile')
const document = require('./document')
const folder = require('./folder')

router.use('/auth', auth)
router.use('/profile', profile)
router.use('/document', document)
router.use('/folder', folder)

module.exports = router
