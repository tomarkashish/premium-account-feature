const Sequelize = require('sequelize');
const sequelize = require('../config/database');

const User = sequelize.define('user', {
    name: Sequelize.STRING,
    email: Sequelize.STRING,
    password: Sequelize.STRING,
    isPremium: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
    },
    totalExpenses: {
        type: Sequelize.INTEGER,
        defaultValue: 0
    }
});

module.exports = User;