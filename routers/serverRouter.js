const express = require('express')
const { list, create, update } = require('../controllers/serverController')
const router = express.Router()

router.get('/list', list)
router.post('/create', create)
router.post('/update', update)

module.exports = router