const { signIn } = require('../services/authService')
const logger = require('../utils/winston')

class authController {
  static signIn(req, res, next) {
    const { username, password } = req.body
    signIn(username, password)
      .then(result => {
        return res.status(200).json(result)
      })
      .catch(error => {
        logger.info(`[AUTH] ${error}`)
        console.log(error);
        return next(error)
      })
  }
}

module.exports = authController