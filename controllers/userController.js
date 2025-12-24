const { listUser, detailUser, createUser, updateUser, destroyUser } = require('../services/userService')
const logger = require('../utils/winston')
const path = require('path')

class userController {
  static list(req, res, next) {
    const query = req.query
    listUser(query)
      .then(result => {
        return res.status(200).json(result)
      })
      .catch(error => {
        logger.error(`[LIST USER] ${error}`)
        return next(error)
      })
  }

  static detail(req, res, next) {
    const { id } = req.params
    detailUser(id)
      .then(result => {
        return res.status(200).json(result)
      })
      .catch(error => {
        logger.error(`[DETAIL USER] ${error}`)
        return next(error)
      })
  }

  static create(req, res, next) {
    createUser(req.user, req.body, req.file)
      .then(result => {
        return res.status(201).json(result)
      })
      .catch(error => {
        logger.error(`[CREATE USER] ${error}`)
        return next(error)
      })
  }

  static update(req, res, next) {
    updateUser(req.user, req.body, req.file)
      .then(result => {
        return res.status(200).json(result)
      })
      .catch(error => {
        logger.error(`[UPDATE USER] ${error}`)
        return next(error)
      })
  }

  static destroy(req, res, next) {
    const { id } = req.params
    destroyUser(id)
      .then(result => {
        return res.status(200).json(result)
      })
      .catch(error => {
        logger.error(`[DESTROY USER] ${error}`)
        return next(error)
      })
  }
}

module.exports = userController