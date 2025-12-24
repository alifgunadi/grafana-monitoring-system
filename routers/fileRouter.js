const express = require('express')
const router = new express.Router()
const {stream} = require('../controllers/fileController')

router.get('/*', stream)

module.exports = router