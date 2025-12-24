require('dotenv').config()
const mqtt = require('mqtt');
const logger = require('./winston');

// initialize the MQTT client
const options = {
    "host": process.env.MQTT_HOST || '89.116.121.128',
    "port": process.env.MQTT_PORT || 1883,
    "protocol": process.env.MQTT_PROTOCOL || 'mqtt',
    "username": process.env.MQTT_USERNAME || 'ravelware',
    "password": process.env.MQTT_PASSWORD || 'r4v3lw4r3',
}
const clientOnline = mqtt.connect(options)

module.exports = clientOnline