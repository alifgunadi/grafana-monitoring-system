const { createUser } = require('../../repostiories/userRepo')
const { encrypt } = require('../../utils/bcrypt')
const moment = require('moment')

const create = async (user, payload, file) => {
  return new Promise((resolve, rejects) => {
    let current_time = moment().format('YYYY-MM-DD HH:mm:ss')
    let newPayload = {
      name: payload.name,
      username: payload.username,
      email: payload.email,
      privilege_id: payload.privilege_id,
      password: encrypt(payload.password),
      image: file ? file.filename : 'defaultuser.png',
      created_by: user.id,
      created_at: current_time,
      updated_at: current_time,
    }
    createUser(newPayload)
      .then((result) => {
        return resolve({ "status": "OK", "message": "Data saved succesfully!", data: { result } })
      })
      .catch(error => {
        rejects(error)
      })
  })

}
module.exports = create