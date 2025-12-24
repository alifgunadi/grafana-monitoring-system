const express = require('express')
const router = new express.Router()
const {signIn} = require('../controllers/authController')

router.post('/', signIn)

module.exports = router