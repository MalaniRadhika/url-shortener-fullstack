const jwt = require('jsonwebtoken')

function createUserToken(payload){
    const token = jwt.sign(payload ,process.env.SECRET_KEY)
return token
}

function validateUserToken(token){
    try {
        const payload = jwt.verify(token,process.env.SECRET_KEY)
        return payload
    } catch (error) {
        return null
    }
}

module.exports = {createUserToken,validateUserToken}