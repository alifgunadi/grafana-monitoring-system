const create = require('./create')
const list = require('./list')
const update = require('./update')
const destroy = require('./destroy')
const detail = require('./detail')

const serverRpo = {
    "createServerRepo": create,
    "listServerRepo": list,
    "updateServerRepo": update,
    "detailServerRepo": detail,
    "destroyServerRepo": destroy,
}

module.exports = serverRpo