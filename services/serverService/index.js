const list = require('./list')
const create = require('./create')
const update = require('./update')
// const detail = require('./detail')
// const destroy = require('./destroy')

const serverService = {
    "listServerService": list,
    "updateServerService": update,
    // "detailServerService": detail,
    // "destroyServerService": destroy,
    "createServerService": create
}

module.exports = serverService