const { user } = require('../../models')

const update = async (id, payload) => {
  return new Promise((resolve, rejects) => {
    user.update(payload, {
      where: { id }
    })
      .then(result => {
        return resolve(result)
      })
      .catch(error => {
        return rejects(error)
      })
  })
}

module.exports = update