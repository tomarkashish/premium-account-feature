const Sequelize = require('sequelize');
require('dotenv').config();
console.log("ENV CHECK:", process.env.DB_USER, process.env.DB_PASS);

const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASS,
    {
        dialect: 'mysql',
        host: 'localhost'
    }
);

module.exports = sequelize;