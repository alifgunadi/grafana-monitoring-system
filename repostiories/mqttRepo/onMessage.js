const clientMQTT = require('./connect')

const { createServerUptimeRepo } = require('../serverUptimeRepo')
const { detailServerRepo } = require('../serverRepo')

const onMessage = async () => {
    clientMQTT.on('message', async function (topic, message) {
        const data = JSON.parse(message.toString())
        console.log(`[MQTT] Received topic: ${topic}, message:`, data)

        // do something
        const matchServer = await detailServerRepo({ name: data.nameServer })
        let server_id = matchServer?.id || null

        if (server_id) {
            let createPayloadSU = {
                server_id,
                uptime: data.metrics.uptimeServer,
                uptime_api: data.metrics.uptimeApi,
                cpu_usage: data.metrics.cpuUsage,
                memory_usage: data.metrics.memoryUsage,
                upload_kbps: data.metrics.networkTraffic.upload_kbps,
                download_kbps: data.metrics.networkTraffic.download_kbps,
                api_status: data.status.apiConnection,
                internet_status: data.status.internet,
                database_status: data.status.databaseConnection,
                webserver_status: data.status.webServerConnection,
                created_at: data.timestamp
            }
            // console.log('create server uptime:', createPayloadSU);

            await createServerUptimeRepo(createPayloadSU)
        }
    })
}

module.exports = onMessage