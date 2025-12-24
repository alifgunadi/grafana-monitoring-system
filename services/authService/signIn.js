require('dotenv').config()
const { decrypt } = require('../../utils/bcrypt')
const jwt = require('jsonwebtoken')
const { findUser } = require('../../repostiories/userRepo')

const signIn = async (username, password) => {
  return new Promise((resolve, rejects) => {
    if (!username || !password) {
      return rejects({ name: "NotFound", errors: [{ message: "Username or Password is wrong!" }] })
    }
    findUser(username)
      .then(result => {
        if (result) {
          const compare = decrypt(password, result.password)
          if (compare) {
            const payload = {
              id: result._id ? result._id : result.id
            }

            const SECRET = process.env.SECRET || 'ravelware'
            const token = jwt.sign({ data: payload }, SECRET)

            let data = {
              ...result,
              token,
              password: null,
              image: result.image ? "stream/user/" + result.image : null,
              privilege: result.privilege.name
            }
            return resolve({ "status": "OK", "message": "", data })
          } else {
            return rejects({ name: "NotFound", errors: [{ message: "Username or Password is wrong!" }] })
          }
        } else {
          return rejects({ name: "NotFound", errors: [{ message: "Username or Password is wrong!" }] })
        }
      })
      .catch(error => {
        rejects(error)
      })
  })
}

module.exports = signIn