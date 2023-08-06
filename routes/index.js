const router = require('express').Router()
const api = require('./api')
const socket = require('./socket')

router.use('/api', api)
router.use('/socket', socket)

module.exports = router
