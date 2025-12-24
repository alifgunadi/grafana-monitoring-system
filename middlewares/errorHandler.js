// const { exec } = require("child_process");

const logger = require("../utils/winston")

const errorHandler = (err, req, res, next) => {
  if (err.name === 'NotFound') {
    return res.status(404).json({
      errors: err.errors
    })
  } else if (err.name === 'Unauthorized') {
    return res.status(401).json({
      errors: err.errors
    })
  } else if (err.name === 'SequelizeConnectionAcquireTimeoutError') {
    // exec("systemctl restart backEndPolytama", (error, stdout, stderr) => {
    //     if (error) {
    //         console.log(`error: ${error.message}`);
    //         return;
    //     }
    //     if (stderr) {
    //         console.log(`stderr: ${stderr}`);
    //         return;
    //     }
    //     console.log(`stdout: ${stdout}`);
    // });
    return res.status(401).json({
      errors: err.errors
    })
  } else if (err.name === 'BadRequest') {
    return res.status(400).json({
      errors: err.errors
    })
  } else if (err.name === 'PaymentRequired') {
    return res.status(402).json({
      errors: err.errors
    })
  } else if (err.name === 'RequestTimeout') {
    return res.status(408).json({
      errors: err.errors
    })
  } else if (err.name === 'InternalServer') {
    return res.status(500).json({
      errors: err.errors
    })
  } else if (err.name === 'SequelizeConnectionRefusedError') {
    return res.status(521).json({
      errors: err.errors
    })
  } else if (err.name === 'SequelizeUniqueConstraintError') {
    return res.status(500).json({
      errors: err.errors
    })
  } else {
    logger.error(err)
    return res.status(500).json({
      errors: [{ message: 'Some error occured in internal server!' }]
    })
  }
}

module.exports = errorHandler