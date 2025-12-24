const { InfluxDB } = require('@influxdata/influxdb-client')

const url = process.env.INFLUX_URL
const token = process.env.INFLUXDB_TOKEN
const org = `ravelware`
const bucket = `pei_monitoring`

const influxClient = new InfluxDB({ url, token })
const queryApi = influxClient.getQueryApi(org)

const metricHistory = async (range = '-1h', gateway_id = null) => {
    const gatewayFilter = gateway_id
        ? `|> filter(fn: (r) => r["gatewayId"] == "${gateway_id}")`
        : ''

    const fluxQuery = `
    from(bucket: "${bucket}")
      |> range(start: ${range})
      |> filter(fn: (r) => r["_measurement"] == "gateway_metrics")
      ${gatewayFilter}
      |> sort(columns: ["_time"], desc: true)
      |> pivot(rowKey:["_time"], columnKey: ["_field"], valueColumn: "_value")
  `

    try {
        const data = await queryApi.collectRows(fluxQuery)
        return data
    } catch (error) {
        throw error
    }
}

module.exports = metricHistory 