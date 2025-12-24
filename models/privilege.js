'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class privilege extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      models.privilege.hasMany(models.user, { foreignKey: 'privilege_id' })
    }
  }
  privilege.init({
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    created_by: DataTypes.INTEGER,
    created_at: {
      type: 'DATETIMEOFFSET',
    },
    updated_by: DataTypes.INTEGER,
    updated_at: {
      type: 'DATETIMEOFFSET',
    },
  }, {
    sequelize,
    modelName: 'privilege',
  });
  return privilege;
};