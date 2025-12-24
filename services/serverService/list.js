const { listServerRepo } = require("../../repostiories/serverRepo")
const logger = require("../../utils/winston")

const list = async (req) => {
    try {
        let finalResult = []
        const result = await listServerRepo()

        result.forEach(el => {
            finalResult.push({
                "id": el.id,
                "name": el.name,
                "site": el.site,
                "flow_meter": el.flow_meter,
                "teamviewer_id": el.teamviewer_id,
                "status": el.status,
                "last_uptime": el.last_uptime,
                "last_uptime_updated_at": el.last_uptime_updated_at,
                "emit_ws": `request-update-${el.name}`,
                "on_ws": `update-${el.name}`
            })
        })

        return {
            status: "OK",
            message: "Fetching data successfully.",
            data: finalResult
        }
    } catch (error) {
        logger.error(`[server list] ${error.message || JSON.stringify(error)}`)
        throw error
    }
}
module.exports = list