const { metricHistoryRepo } = require("../../repostiories/influxRepo")
const logger = require("../../utils/winston")

const history = async (req) => {
    try {
        const { range, gateway_id } = req.query

        const result = await metricHistoryRepo(range, gateway_id)

        return {
            status: "OK",
            message: "Fetching data successfully.",
            data: result
        }
    } catch (error) {
        logger.error(`[metric history] ` + error.message || JSON.stringify(error))
        throw error
    }
}
module.exports = history