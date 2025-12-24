const find = require('./find')
const detail = require('./detail')
const list = require('./list')
const create = require('./create')
const update = require('./update')
const destroy = require('./destroy')
const download = require('./download')
const createOrUpdate = require('./createOrUpdate')

const userRepo = {
  'findUser': find,
  'detailUser': detail,
  'listUser': list,
  'createUser': create,
  'updateUser': update,
  'destroyUser': destroy,
  'downloadUser': download,
  'createOrUpdateUser': createOrUpdate,
}

module.exports = userRepo