'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class user extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      user.belongsTo(models.privilege, { foreignKey: 'privilege_id' })
    }
  }
  user.init({
    name: DataTypes.STRING,
    username: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    image: DataTypes.STRING,
    password: DataTypes.STRING,
    privilege_id: {
      type: DataTypes.UUID,
    },
    created_by: DataTypes.UUID,
    created_at: {
      type: 'DATETIMEOFFSET',
    },
    updated_by: DataTypes.UUID,
    updated_at: {
      type: 'DATETIMEOFFSET',
    },
  }, {
    freezeTableName: true,
    sequelize,
    modelName: 'user',
  });
  return user
}