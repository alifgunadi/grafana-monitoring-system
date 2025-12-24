const { metricHistoryService } = require("../services/metricService");

class MetricController {
    static history(req, res, next) {
        metricHistoryService(req)
            .then((result) => {
                return res.status(200).json(result)
            })
            .catch((error) => {
                return next(error)
            })
    }
}
module.exports = MetricController