const jwt = require('jsonwebtoken');

const jwt_secret = "MY_SUPER_SECRET_KEY_12345";

function generateToken(user, sessionToken){
    return jwt.sign({
        id: user.id,
        email: user.email,
        session: sessionToken
    }, jwt_secret, {expiresIn: "7d"});
};

module.exports = generateToken;