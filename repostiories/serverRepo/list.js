const { view_status_server } = require('../../models')

const list = async (query) => {
    return await view_status_server.findAll({
        where: query
    })
}
module.exports = list