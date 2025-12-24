const { user } = require('../../models')

const create = async (payload) => {
  return new Promise((resolve, rejects) => {
    user.create(payload)
      .then(result => {
        return resolve(result)
      })
      .catch(error => {
        return rejects(error)
      })
  })
}

module.exports = create