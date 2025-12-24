const express = require('express')
const router = new express.Router()
const { list, detail, create, update, destroy } = require('../controllers/userController')
const multer = require('multer')
const fs = require('fs')

const ensureFolderExists = (folderPath) => {
  if (!fs.existsSync(folderPath)) {
    fs.mkdirSync(folderPath, { recursive: true })
  }
}

const storage = multer.diskStorage({
  destination: function (req, file, callback) {
    const destinationFolder = 'storage/user/'
    ensureFolderExists(destinationFolder)
    callback(null, destinationFolder)
  },
  filename: function (req, file, callback) {
    callback(null, Date.now() + "_" + file.originalname)
  }
})
const upload = multer({ storage: storage })

router.get('/', list)
router.get('/userId/:id', detail)
router.post('/create', upload.single('image'), create)
router.post('/update', upload.single('image'), update)
router.delete('/userId/:id', destroy)

module.exports = router