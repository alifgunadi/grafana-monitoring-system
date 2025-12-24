const { server } = require('../../models')

const update = async (payload, query) => {
    return await server.update(payload, {
        where: query
    })
}
module.exports = update