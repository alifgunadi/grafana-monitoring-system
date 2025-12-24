const { user } = require('../../models')

const destroy = async (id) => {
	return new Promise((resolve, rejects) => {
		user.destroy({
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

module.exports = destroy