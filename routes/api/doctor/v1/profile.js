const express = require('express')
const { requireDoctorToken } = require('../../../../middlewares/authJWT')
const router = express.Router();

router.get('/', requireDoctorToken, async(req, res) => {
	res.json(req.user)
})

module.exports = router;
