const router = require('express').Router()
const multer = require('multer')
const im = require('imagemagick')
const pdfthumb = require('pdf-thumbnail')
const fs = require('fs/promises')
const mongoose = require('mongoose')
const path = require('path')

const DocumentModel = require('../../../../models/document')
const { requirePatientToken } = require('../../../../middlewares/authJWT')

const exts = {
	'image/jpeg': 'jpg',
	'image/png': 'png',
	'application/pdf': 'pdf',
}

const storage = multer.diskStorage({
	destination: (req, file, cb) => cb(null, './files/'),
	filename: (req, file, cb) => cb(null, Date.now()+'-'+Math.round(Math.random()*1e9)+'.'+exts[file.mimetype])
})
const upload = multer({ storage })

router.post('/encrypted/:folder', requirePatientToken, async(req, res) => {
	try {
		const mime = req.body.mime;
		const filename = Date.now()+'-'+Math.round(Math.random()*1e9)+'.'+exts[mime];
		const filepath = path.join('./files', filename)
		await fs.writeFile(filepath, req.body.cipher, 'base64')
		const document = new DocumentModel({
			name: req.body.name,
			filename: filename,
			mimetype: mime,
			patient: req.user._id,
			folder: req.params.folder,
			size: req.body.size,
			iv: req.body.iv,
		})
		await document.save()
		res.status(200).end(document._id.toString())
	} catch (e) {
		console.error(e)
		res.status(500).end(e.message)
	}
})

router.post('/:folder', requirePatientToken, upload.single('file'), (req, res) => {
	new Promise((resolve, reject) => {
		const mime = req.file.mimetype || req.file.type;
		console.log(mime)
		if(mime==='application/pdf') {
			pdfthumb(fs.createReadStream(req.file.path), { resize: { height: 200, width: 200 } }).then(data => {
				data.pipe(fs.createWriteStream('./files/thumbnails/'+req.file.filename+'.jpg'))
				resolve()
			}).catch(e => {
				reject(e.message)
				console.error(e);
			})
		} else if(mime==='image/png' || mime==='image/jpeg') {
			im.convert([req.file.path,  '-resize', '200x200', './files/thumbnails/'+req.file.filename+'.jpg'], (err, stdout) => {
				if(err) {
					reject(err.message)
					console.error(err)
				} else
					resolve();
			})
		}
		else reject('unknown image type')
	}).then(() => {
		const toSave = new DocumentModel({
			name: req.body.name||req.file.originalname||req.file.name,
			filename: req.file.filename,
			mimetype: req.file.mimetype || req.file.type,
			patient: req.user._id,
			folder: req.params.folder,
			size: req.file.size
		})
		return toSave.save()
	}).then(() => {
		res.status(200).send(req.file.filename)
	}).catch(e => {
		res.status(500).end(e)
	})
})

router.get('/:folder', requirePatientToken, async(req, res) => {
	try {
		const list = await DocumentModel.find({ patient: mongoose.Types.ObjectId(req.user._id), folder: req.params.folder })
		res.status(200).json({ list })
	} catch (error) {
		res.status(500).json({ message: error.message })
	}
})


module.exports = router;
