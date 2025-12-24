'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class view_status_server extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    }
    view_status_server.init({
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
        last_uptime: DataTypes.STRING,
        last_uptime_updated_at: DataTypes.DATE,
        status: DataTypes.STRING,
    }, {
        freezeTableName: true,
        sequelize,
        modelName: 'view_status_server',
    });
    return view_status_server
}