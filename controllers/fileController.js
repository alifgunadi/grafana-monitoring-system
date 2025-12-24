const { streamFile } = require('../services/fileService');
const logger = require('../utils/winston');

class fileController {
  static stream(req, res, next) {
    const { url } = req
    streamFile(url)
      .then(result => {
        return result.pipe(res)
      })
      .catch(error => {
        logger.error(`[STREAM FILE] ${error}`)
        return next(error)
      })
  }
}

module.exports = fileController