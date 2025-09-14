// backend/config/database.js

const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('my_app_db', 'root', 'Sathish@', {
  host: 'localhost',
  dialect: 'mysql',
  logging: false
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('MySQL connected successfully!');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
};

module.exports = { sequelize, connectDB };