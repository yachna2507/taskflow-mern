
require('dotenv').config();
const jwt = require('jsonwebtoken');

module.exports = function(req, res, next) {
    //1. Header se token nikalo
    const token = req.header('x-auth-token');
    if(!token)
        return res.status(401).json({ msg: 'No token, auth denied' });
//2. Verify karo  - try catch lagana compulsary
try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded.id; // Agle route m req.user.id milega
    next(); //Bhul gye to reqest hang ho jayegi
} catch {
    res.status(401).json({ msg: 'Token is not valid' });
}
}