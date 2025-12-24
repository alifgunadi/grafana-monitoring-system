'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class system_alert extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    }
    system_alert.init({
        name_server: DataTypes.STRING,
        site_server: DataTypes.STRING,
        server_id: DataTypes.INTEGER,
        flow_meter: DataTypes.STRING,
        description: DataTypes.TEXT,
        created_at: {
            type: 'DATETIMEOFFSET',
        }
    }, {
        freezeTableName: true,
        sequelize,
        modelName: 'system_alert',
    });
    return system_alert
}