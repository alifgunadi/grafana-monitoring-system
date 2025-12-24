const { server_uptime } = require('../../models')

const create = async (paylod) => {
    return await server_uptime.create(paylod)
}
module.exports = create