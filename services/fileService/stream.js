const fs = require('fs')

const stream = (path = null) => {
	return new Promise((resolve, rejects) => {
		try {
			const pathFile = decodeURI(process.cwd() + '/storage' + path)
			if (path && fs.existsSync(pathFile) && fs.lstatSync(pathFile).isFile()) {
				return resolve(fs.createReadStream(pathFile))
			} else {
				return rejects({ name: "NotFound", errors: [{ message: "File not found!" }] })
			}
		} catch (error) {
			resolve(error)
		}
	})
}
module.exports = stream