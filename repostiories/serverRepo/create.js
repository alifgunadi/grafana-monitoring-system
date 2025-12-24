const { server } = require('../../models')

const create = async (payload) => {
    return await server.create(payload)
}
module.exports = create