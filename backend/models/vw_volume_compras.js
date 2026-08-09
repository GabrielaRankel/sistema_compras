const { DataTypes } = require('sequelize')
const db = require('../db/conn')

// ERRO: o model é nomeado internamente como "VwTotalCategoria", mas representa a view
// "vw_volume_compras" (volume financeiro por produto, não por categoria). Nome incoerente com
// o propósito real, o que pode confundir quem for dar manutenção no código futuramente.
const VwVolumeCompras = db.define('VwTotalCategoria', {
    nome: {
        type: DataTypes.STRING(100),
        primaryKey: true
    },
    quantidade_total_movimentada: {
        type: DataTypes.INTEGER
    },
    valor_financeiro_movimentado: {
        type: DataTypes.DECIMAL(10, 2)
    }
}, {
    timestamps: false,
    tableName: 'vw_volume_compras'
})

module.exports = VwVolumeCompras