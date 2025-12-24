const { createServerService, listServerService, updateServerService } = require("../services/serverService");

class ServerController {

    static list(req, res, next) {
        listServerService(req)
            .then((result) => {
                return res.status(200).json(result)
            })
            .catch((err) => {
                return next(err)
            })
    }

    static create(req, res, next) {
        createServerService(req)
            .then((result) => {
                return res.status(201).json(result)
            })
            .catch((err) => {
                return next(err)
            })
    }

    static update(req, res, next) {
        updateServerService(req)
            .then((result) => {
                return res.status(201).json(result)
            })
            .catch((err) => {
                return next(err)
            })
    }
}

module.exports = ServerController