const { createServerRepo, listServerRepo } = require("../../repostiories/serverRepo")
const logger = require("../../utils/winston")

const create = async (req) => {
    try {
        const { id: user_id } = req.user
        const { name, site, flow_meter, teamviewer_id } = req.body
        const createPayload = { name, site, flow_meter, teamviewer_id, created_by: user_id, created_at: new Date() }

        const servers = await listServerRepo()
        const matchServers = servers.find(el => el.name === name)

        if (matchServers) {
            throw { name: "BadRequest", errors: [{ message: "Server name can't be duplicated!" }] }
        }

        const createResult = await createServerRepo(createPayload)

        return {
            status: "OK",
            message: "Data saved successfully.",
            data: createResult
        }
    } catch (error) {
        logger.error(`[server create] ${error.message || JSON.stringify(error)}`)
        throw error
    }
}
module.exports = create