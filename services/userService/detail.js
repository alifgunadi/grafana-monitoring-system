const { detailUser } = require('../../repostiories/userRepo')

const detail = async (id) => {
    return new Promise((resolve, rejects) => {
        detailUser(id)
            .then(result => {
                if (result) {
                    let data = {
                        ...result,
                        password: null,
                        image: result.image ? encodeURI("stream/user/" + result.image) : null
                    }
                    return resolve({ "status": "OK", "message": "", data })
                } else {
                    return rejects({ name: "NotFound", errors: [{ message: "Data not found!" }] })
                }
            })
            .catch(error => {
                rejects(error)
            })
    })

}
module.exports = detail