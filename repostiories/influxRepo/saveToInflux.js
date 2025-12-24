const { Point } = require('@influxdata/influxdb-client')

const client = require('./client')

const org = `ravelware`
const bucket = `pei_monitoring`

const saveToInflux = async (data) => {
    try {
        const writeApi = client.getWriteApi(org, bucket, 'ns')
        const point = new Point('gateway_metrics')
            .tag('gatewayId', data.gatewayId)
            // .booleanField('api_ok', data.status.apiConnection)
            // .booleanField('internet_ok', data.status.internet)
            // .booleanField('db_ok', data.status.databaseConnection)
            .floatField('cpu_usage', data.metrics.cpuUsage)
            .floatField('mem_usage', data.metrics.memoryUsage)
            .floatField('net_upload', data.metrics.networkTraffic.upload_kbps)
            .floatField('net_download', data.metrics.networkTraffic.download_kbps)
            .intField('uptime', data.metrics.uptimeServer)

        writeApi.writePoint(point)

        await writeApi.flush()
        // console.log(`[INFLUXDB] Data recorded for ${data.gatewayId}`)
    } catch (error) {
        throw error
    }
}
module.exports = saveToInflux