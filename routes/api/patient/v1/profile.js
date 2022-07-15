const express = require('express')
const { requirePatientToken } = require('../../../../middlewares/authJWT')
const router = express.Router();

router.get('/', requirePatientToken, async(req, res) => {
	res.json(req.user)
})

module.exports = router;
