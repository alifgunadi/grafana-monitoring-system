const { user, privilege } = require('../../models')

const list = async (query) => {
  return new Promise((resolve, rejects) => {
    user.findAll({
      where: query,
      raw: true,
      nest: true,
      include: [{
        model: privilege,
        attributes: ['name']
      }]
    })
      .then(result => {
        return resolve(result)
      })
      .catch(error => {
        return rejects(error)
      })
  })
}

module.exports = list