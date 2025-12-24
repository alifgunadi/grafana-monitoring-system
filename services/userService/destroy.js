const { destroyUser, detailUser } = require('../../repostiories/userRepo')
const fs = require('fs')
const logger = require('../../utils/winston')

const storageUser = 'storage/user/'

const destroy = async (id) => {
	return new Promise((resolve, rejects) => {
		// delete old image
		detailUser(id)
			.then(result => {
				if (result && result.image) {
					try {
						fs.unlinkSync(`${storageUser}${result.image}`)
					} catch (error) {
						logger.error(`[DELETE USER] Delete file error: ${error}`)
					}
				}
			})

		destroyUser(id)
			.then(result => {
				if (result) {
					// NEED TO DO: delete image from storage
					return resolve({ "status": "OK", "message": "Data deleted succesfully!", data: {} })
				} else {
					return rejects({ name: "NotFound", errors: [{ message: "Data not found!" }] })
				}
			})
			.catch(error => {
				rejects(error)
			})
	})

}
module.exports = destroy