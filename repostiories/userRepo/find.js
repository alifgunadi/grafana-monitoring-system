const { user, privilege } = require('../../models')
const { Op } = require('sequelize')

const find = async (username) => {
  return new Promise((resolve, rejects) => {
    user.findOne({
      where: {
        [Op.or]: [
          { username },
          { email: username }
        ]
      },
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

module.exports = find