const sequelize = require('../db/sequelize.js');

const User = require('./user.model.js');


module.exports = { sequelize, User };