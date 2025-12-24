'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class server extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    }
    server.init({
        name: DataTypes.STRING,
        site: DataTypes.STRING,
        flow_meter: DataTypes.STRING,
        teamviewer_id: DataTypes.STRING,
        created_by: DataTypes.INTEGER,
        created_at: {
            type: 'DATETIMEOFFSET',
        },
        updated_by: DataTypes.INTEGER,
        updated_at: {
            type: 'DATETIMEOFFSET',
        },
    }, {
        freezeTableName: true,
        sequelize,
        modelName: 'server',
    });
    return server
}