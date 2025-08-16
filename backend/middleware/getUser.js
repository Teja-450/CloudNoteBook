var jwt = require('jsonwebtoken');
const SECRET = 'iamBatman';

const getUser = (req,res ,next)=>{
    const token = req.header('authToken');
    if(!token){
        res.status(401).send({errors:"plz authenticate with a valid token"})
    }

    try {
        const data = jwt.verify(token, SECRET);
        req.user = data.user;
        next();
    } catch (error) {
        res.status(401).send({errors:"plz authenticate with a valid token"})
    }
    
}


module.exports = getUser ; 



