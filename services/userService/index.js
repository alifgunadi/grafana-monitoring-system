const list = require('./list')
const detail = require('./detail')
const create = require('./create')
const update = require('./update')
const destroy = require('./destroy')

const userService = {
  'listUser': list,
  'detailUser': detail,
  'createUser': create,
  'updateUser': update,
  'destroyUser': destroy,
}

module.exports = userService