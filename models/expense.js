const Sequelize = require('sequelize');
const sequelize = require('../config/database');

const Expense = sequelize.define('expense', {
    amount: Sequelize.INTEGER,
    description: Sequelize.STRING
});

module.exports = Expense;