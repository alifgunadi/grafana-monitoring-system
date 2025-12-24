const express = require('express')
const router = new express.Router()

const auth = require('../middlewares/auth')

const authRouter = require('./authRouter')
const userRouter = require('./userRouter')
const fileRouter = require('./fileRouter')
const metricRouter = require('./metricRouter')
const serverRouter = require('./serverRouter')

router.get('/check-connect', (req, res) => {
  if (res) {
    res.status(200).send('OK')
  } else {
    res.status(400).send('ERROR')
  }
})

router.use('/stream', fileRouter)

router.use('/sign-in', authRouter)
router.use('/user', auth, userRouter)
router.use('/metric', auth, metricRouter)
router.use('/server', auth, serverRouter)

module.exports = router