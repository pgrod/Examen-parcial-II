const { DataTypes } = require('sequelize');
const sequelize = require('../conexion/db');

const Producto = sequelize.define('Producto', {
    partNumber: {
        type: DataTypes.TEXT
    },
    'category.code': {
        type: DataTypes.TEXT
    },
    'brand.code': {
        type: DataTypes.TEXT
    },
    value: {
        type: DataTypes.DOUBLE
    }
}, {
    tableName: 'product_v6',
    timestamps: false
});

Producto.removeAttribute('id');

module.exports = Producto;