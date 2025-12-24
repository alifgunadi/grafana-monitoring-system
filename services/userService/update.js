const { updateUser, detailUser } = require('../../repostiories/userRepo')
const { encrypt } = require('../../utils/bcrypt')
const logger = require('../../utils/winston')
const fs = require('fs')
const moment = require('moment')
const storage_user = 'storage/user/'
const default_image = 'defaultuser.png' // nama file gambar default

const update = async (user, payload, file) => {
  return new Promise((resolve, rejects) => {
    let { id, name, username, email, privilege, password } = payload
    let current_time = moment().format("YYYY-MM-DD HH:mm:ss")
    let newPayload = {
      name,
      username,
      email,
      privilege,
      updated_by: user.id,
      updated_at: current_time
    }

    if (file && file != null && file != "") {
      detailUser(id)
        .then(result => {
          // jika gambar bukan default, hapus gambar lama
          if (result && result.image !== default_image && result.image !== file.filename) {
            try {
              fs.unlinkSync(`${storage_user}${result.image}`)
            } catch (error) {
              logger.error(`[UPDATE USER] Delete file error: ${error}`)
            }
          }
        })

      newPayload.image = file.filename
    }

    // encrypt password
    if (password && password != null && password != "" && password !== "null") {
      newPayload.password = encrypt(password)
    }

    updateUser(id, newPayload)
      .then(results => {
        if (Array.isArray(results)) {
          return resolve({ "status": "OK", "message": "Data updated succesfully!", data: {} })
        } else {
          return rejects({ name: "NotFound", errors: [{ message: "Data not found!" }] })
        }
      })
      .catch(error => {
        rejects(error)
      })
  })
}

module.exports = update