const { server } = require('../../models')

const detail = async (query) => {
    return await server.findOne({
        raw: true,
        // nest
        where: query
    })
}
module.exports = detail