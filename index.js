require('dotenv').config()
const express = require('express')
const cors = require('cors')

const routers = require('./routers')
const logger = require('./utils/winston')
const app = express()
const PORT = process.env.PORT || 3000
const packageJson = require('./package.json')

const errorHandler = require('./middlewares/errorHandler')
const startMQTT = require('./repostiories/mqttRepo/onMessage')

app.use(cors())
// app.use(express.urlencoded({ extended: false }))
app.use(express.json())
app.use(routers)
app.use(errorHandler)

// start MQTT
startMQTT()

logger.info(`[MAIN] Starting application ${packageJson.name} version ${packageJson.version}`)

app.listen(PORT, () => {
  logger.info("[MAIN] Server is up on port " + PORT)
})