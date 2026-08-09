const { Sequelize } = require('sequelize')

const db = new Sequelize('db_compras', 'root', 'sua_nova_senha', {
    host: 'localhost',
    dialect: 'mysql',
    port: 3306
})

module.exports = db