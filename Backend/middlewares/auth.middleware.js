const {validateUserToken} = require("../utils/token.js")
function authenticationMiddleware(req,res,next){
    const authHeader = req.headers['authorization'];
    if(!authHeader) return next();
    if(!authHeader.startsWith('Bearer'))
        return res.status(400).json({error:'authorization header must start with bearer'})
    const[_,token] = authHeader.split(' ');
    const payload = validateUserToken(token)
    req.user = payload;
    next();
}
function ensureAuthenticated(req,res,next){
    if (!req.user || !req.user.id){
        return res.status(400).json({error:'You must be logged in to access this resources'})
    }
next()
}
module.exports = {authenticationMiddleware,ensureAuthenticated}


