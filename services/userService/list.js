const { listUser } = require('../../repostiories/userRepo')
const moment = require('moment')

const list = async (query) => {
  return new Promise((resolve, rejects) => {
    const { username } = query
    const data_query = {}

    if (username) {
      data_query.username = username
    }

    listUser(data_query)
      .then(results => {
        let data = []
        if (Array.isArray(results)) {
          results.map(async result => {

            let user = {
              // ...result,
              id: result?.id,
              name: result?.name,
              username: result?.username,
              email: result?.email,
              password: null,
              image: result.image ? encodeURI("stream/user/" + result.image) : null,
              privilege_id: result?.privilege_id,
              privilege: result.privilege?.name,
              created_by: result?.created_by,
              updated_by: result?.updated_by,
              created_at: moment(result?.created_at).format('YYYY-MM-DD HH:mm:ss'),
              updated_at: moment(result?.updated_at).format('YYYY-MM-DD HH:mm:ss'),
            }

            data.push(user)
          })

          return resolve({ "status": "OK", "message": "", data })
        } else {
          return rejects({ username: "NotFound", errors: [{ message: "Userusername or Password is wrong!" }] })
        }
      })
      .catch(error => {
        rejects(error)
      })
  })

}
module.exports = list