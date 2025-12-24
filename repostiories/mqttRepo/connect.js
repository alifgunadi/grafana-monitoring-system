require('dotenv').config()
var clientMQTT = require('../../utils/mqtt')
const logger = require('../../utils/winston')

clientMQTT.on("connect", async function () {
    try {
        const HOST = process.env.MQTT_HOST || '89.116.121.128'
        const PORT = process.env.MQTT_PORT || 1883

        const TOPICS = [
            process.env.MQTT_MAIN_TOPIC
        ]

        const subscriptionTopics = TOPICS.filter(topic => topic).map(topic => {
            if (topic.includes('#') || topic.includes('+')) {
                return topic
            }
            return `${topic}/#`
        })

        clientMQTT.subscribe(subscriptionTopics, { qos: 1 }, (err, granted) => {
            if (err) {
                logger.error(`[MQTT] Failed to subscribe to topics: ${err.message}`)
                return
            }

            const successfulSubs = granted.map(item => item.topic)
            logger.info(`[MQTT] Connected to ${HOST}:${PORT} Successfully subscribed to: ${successfulSubs.join(', ')}`)
        })
    }
    catch (e) {
        logger.error(`[MQTT] error: ${e}`)
    }
})

module.exports = clientMQTT