const { updateServerRepo, listServerRepo } = require("../../repostiories/serverRepo")
const logger = require("../../utils/winston")

const update = async (req) => {
    try {
        const { id: user_id } = req.user
        const { id, name, site, flow_meter, teamviewer_id } = req.body
        const updatePayload = { name, site, flow_meter, teamviewer_id, updated_by: user_id, updated_at: new Date() }

        const servers = await listServerRepo()
        const matchServers = servers.find(el => el.name === name)


        if (!name || !site || !flow_meter || !teamviewer_id) {
            let missingField = ''

            if (!name) missingField = 'name'
            else if (!site) missingField = 'site'
            else if (!flow_meter) missingField = 'FM'
            else if (!teamviewer_id) missingField = 'TeamViewer ID'

            throw {
                name: "BadRequest", errors: [{ message: `Server ${missingField} is required!` }]
            }
        }

        if (matchServers) {
            throw { name: "BadRequest", errors: [{ message: "Server name can't be updated! Please check the server name." }] }
        }

        const updatedResult = await updateServerRepo(updatePayload, { id })

        return {
            status: "OK",
            message: "Data saved successfully.",
            data: updatedResult
        }
    } catch (error) {
        logger.error(`[server update] ${error.message || JSON.stringify(error)}`)
        throw error
    }
}
module.exports = update