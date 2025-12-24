const { InfluxDB } = require('@influxdata/influxdb-client')

const token = process.env.INFLUXDB_TOKEN
const url = 'http://127.0.0.1:8086'

const client = new InfluxDB({ url, token })

module.exports = client