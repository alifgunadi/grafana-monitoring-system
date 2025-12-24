const { user, privilege } = require('../../models')

const detail = async (id) => {
	return new Promise((resolve, rejects) => {
		user.findOne({
			where: { id },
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

module.exports = detail