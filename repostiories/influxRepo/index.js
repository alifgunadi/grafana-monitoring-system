const saveToInflux = require('./saveToInflux')
const metricHistory = require('./metricHistory')

const influxRepo = {
    "saveToInfluxRepo": saveToInflux,
    "metricHistoryRepo": metricHistory,
}

module.exports = influxRepo