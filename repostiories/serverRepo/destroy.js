const { server } = require('../../models')

const destroy = async (query) => {
    return await server.destroy({
        where: query
    })
}
module.exports = destroy