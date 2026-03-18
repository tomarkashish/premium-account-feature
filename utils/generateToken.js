const jwt = require('jsonwebtoken');

const generateToken = (id, isPremium) => {
    return jwt.sign(
        { userId: id, isPremium },
        process.env.JWT_SECRET
    );
};

module.exports = generateToken;