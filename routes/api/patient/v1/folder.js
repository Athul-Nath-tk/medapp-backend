const express = require('express')
const { requirePatientToken } = require('../../../../middlewares/authJWT')
const router = express.Router();
const FolderModel = require('../../../../models/folder')
const mongoose = require('mongoose')

router.get('/', requirePatientToken, async(req, res) => {
	res.json({
		list: await FolderModel.aggregate([
			{$match: {patient: new mongoose.Types.ObjectId(req.user._id)}},
			{$lookup: {from: 'documents', foreignField: 'folder', localField: '_id', as: 'list'}}
		]),
	})
})
router.post('/', requirePatientToken, async(req, res) => {
	try {
		const folder = new FolderModel({
			name: req.body.name,
			patient: req.user._id,
		})
		await folder.save()
		res.status(201).json(folder)
	} catch (e) {
		res.status(500).json({message: e.message})
	}
})
router.patch('/:folder', requirePatientToken, async(req, res) => {
	try {
		await FolderModel.updateOne({_id: req.params.folder}, {$set: {name: req.body.name}})
		res.status(204).end()
	} catch (e) {
		res.status(500).json({message: e.message})
	}
})
router.delete('/:folder', requirePatientToken, async(req, res) => {
	try {
		await FolderModel.deleteOne({_id: req.params.folder, patient: req.user._id})
		res.status(204).end()
	} catch (e) {
		res.status(500).json({message: e.message})
	}
})

module.exports = router;
