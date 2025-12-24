'use strict';
const {
    Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
    class server_uptime extends Model {
        /**
         * Helper method for defining associations.
         * This method is not a part of Sequelize lifecycle.
         * The `models/index` file will call this method automatically.
         */
        static associate(models) {
            // define association here
        }
    }
    server_uptime.init({
        server_id: DataTypes.INTEGER,
        uptime: DataTypes.BIGINT,
        uptime_api: DataTypes.BIGINT,
        cpu_usage: DataTypes.BIGINT,
        memory_usage: DataTypes.BIGINT,
        upload_kbps: DataTypes.BIGINT,
        download_kbps: DataTypes.BIGINT,
        api_status: DataTypes.BOOLEAN,
        internet_status: DataTypes.BOOLEAN,
        database_status: DataTypes.BOOLEAN,
        webserver_status: DataTypes.BOOLEAN,
        created_at: {
            type: 'DATETIMEOFFSET',
        }
    }, {
        freezeTableName: true,
        sequelize,
        modelName: 'server_uptime',
    });
    server_uptime.removeAttribute('id')
    return server_uptime
}