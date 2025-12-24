const express = require('express')
const router = new express.Router()
const { history } = require('../controllers/metricController')

router.get('/history', history)

module.exports = router