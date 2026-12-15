const express = require('express')
const cors = require('cors')
const Producto = require('./modelos/Producto')
const sequelize = require('./conexion/db')

const app = express()

app.use(express.json())
app.use(cors())

app.get('/promedioCategoria', async (req, resp) => {

    try {

    const result = await Producto.findAll({
    attributes: [
        ['category.code', 'categoria'],
        [sequelize.fn('AVG', sequelize.col('value')), 'promedio']
    ],
    group: ['categoria'],
    raw: true
})

        if (result.length > 0) {
            resp.status(200).json(result)
        }
        else {
            resp.status(400).json({ 'mensaje': 'No hay data' })
        }

    } catch (error) {

        resp.status(500).json({ 'mensaje': 'Ocurrio un error' + error })
    }
})

app.get('/cantidadMarca', async (req, resp) => {

    try {

        const result = await Producto.findAll({

            attributes: [
                ['brand.code', 'marca'],
                [sequelize.fn('COUNT', sequelize.col('*')), 'cantidad']
            ],
            group: ['marca'],
            raw: true
        })

        if (result.length > 0) {
            resp.status(200).json(result)
        }
        else {
            resp.status(400).json({ 'mensaje': 'No hay data' })
        }

    } catch (error) {

        resp.status(500).json({ 'mensaje': 'Ocurrio un error' + error })
    }
})

app.listen(5000, () => {
    console.log('ejecutando backend')
})