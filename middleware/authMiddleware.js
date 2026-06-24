const jwt = require('jsonwebtoken')


const jwt_secret = 'trendsed nodejs'

const authMiddleware = (req, res, next) => {
    let token = req.headers.authorization.split(' ')[1]

    let decode = jwt.verify(token, jwt_secret)

    console.log(decode)
    next()
}

module.exports = authMiddleware