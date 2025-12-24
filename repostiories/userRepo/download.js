const { user, privilege } = require('../../models')
const moment = require('moment')

const downloadExcelUserRepo = async (query) => {
  return new Promise((resolve, rejects) => {
    user.findAll({
      where: query,
      raw: true,
      nest: true,
      include: [{
        model: privilege
      }]
    })
      .then((results) => {
        let data = []
        if (Array.isArray(results)) {
          results.map(async result => {
            let user = {
              id: result.id,
              name: result.name,
              username: result.username,
              email: result.email,
              privilege: result.privilege ? result.privilege.name : null,
              created_at: result.created_at ? moment(result.created_at).format('YYYY-MM-DD HH:mm:ss') : null,
              updated_at: result.updated_at ? moment(result.updated_at).format('YYYY-MM-DD HH:mm:ss') : null
            }
            data.push(user)
          })
          // console.log('data dari repo: ', data)
          return resolve(data)
        }
      })
      .catch(error => {
        return rejects(error)
      })
  })
}

module.exports = downloadExcelUserRepo