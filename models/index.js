'use strict';

const fs = require('fs');
const path = require('path');
const Sequelize = require('sequelize');
const logger = require('../utils/winston');
const basename = path.basename(__filename);
const env = process.env.NODE_ENV || 'development';
const config = require('../config/config.json')[env];
const db = {};

const options = {
  ...config,
  logging: false,
  timezone: "+07:00",
  define: {
    freezeTableName: true,
    timestamps: false,
  }
}

Sequelize.DATE.prototype._stringify = function _stringify(date) {
  return this._applyTimezone(date).format('YYYY-MM-DD HH:mm:ss.SSS');
};

let sequelize = new Sequelize(config.database, config.username, config.password, options);

sequelize.authenticate()
  // sequelize.sync()
  .then(() => {
    logger.info(`[DATABASE] Connection has been established successfully.`);
  }).catch((error) => {
    logger.error(`[DATABASE] ${error}`);
  })

fs
  .readdirSync(__dirname)
  .filter(file => {
    return (file.indexOf('.') !== 0) && (file !== basename) && (file.slice(-3) === '.js');
  })
  .forEach(file => {
    const model = require(path.join(__dirname, file))(sequelize, Sequelize.DataTypes);
    db[model.name] = model;
  });

Object.keys(db).forEach(modelName => {
  if (db[modelName].associate) {
    db[modelName].associate(db);
  }
});

db.sequelize = sequelize;
db.Sequelize = Sequelize;

module.exports = db;
