const jwt = require('jsonwebtoken')

module.exports = async(req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (token == null){
        return res.status(401).json({
            status : 'error in jwt',
            message: 'Token is empty'
        });
    }

    const jwtAudience = process.env.JWT_AUDIENCE || 'product-service';

    jwt.verify(token, process.env.JWT_SECRET, {
        audience: jwtAudience
    }, (err, decoded) => {
        if (err) {
            return res.status(403).json({
                status : 'error in jwt',
                message: 'Token is invalid'
            });
        }
        req.email = decoded.email;
        next();
    });
}