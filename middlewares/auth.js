require('dotenv').config()
const jwt = require('jsonwebtoken')
const { detailUser } = require('../repostiories/userRepo')

const SECRET = process.env.SECRET || 'ravelware'

const auth = async (req, res, next) => {
  req.headLog = req.headers['x-forwarded-for'] || req.connection.remoteAddress + ' ' + req.url + ', body: ' + JSON.stringify(req.body)
  try {
    const token = req.header('Authorization').replace('Bearer ', '')
    const decoded = jwt.verify(token, SECRET)
    const user = await detailUser(decoded.data.id)

    if (!user) {
      throw new Error()
    }
    else {
      req.token = token
      req.user = user
      next()
    }

  } catch (error) {
    return next({ name: 'Unauthorized', errors: [{ message: "Anda belum login! Silakan login dahulu." }] })
  }
}

module.exports = auth