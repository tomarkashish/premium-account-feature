const Sequelize = require('sequelize');
const sequelize = require('../config/database');

const Order = sequelize.define('order', {
    orderid: Sequelize.STRING,
    paymentid: Sequelize.STRING,
    status: Sequelize.STRING
});

module.exports = Order;