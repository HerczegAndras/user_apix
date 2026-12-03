const sequelize = require('../db/sequelize.js');

const User = require('./user.model.js');
const Role = require('./role.model.js')
const UserRole = require('./userRole.model.js')


User.belongsToMany(Role, { through: UserRole, foreignKey: 'userId', otherKey: 'roleId', ass: 'roles' })
User.belongsToMany(Role, { through: UserRole, foreignKey: 'roleId', otherKey: 'userId', ass: 'users' })
module.exports = { sequelize, User, Role, UserRole };