const { user } = require('../../models')

const createOrUpdate = async (query, payload) => {
  return new Promise((resolve, rejects) => {
    user.findOne({
      where: query
    })
      .then(result => {
        if (result) {
          return result.update(payload)
        } else {
          return user.create({
            ...payload,
            image: 'defaultuser.png',
          })
        }
      })
      .then(result => {
        return resolve(result)
      })
      .catch(error => {
        return rejects(error)
      })
  })
}

module.exports = createOrUpdate