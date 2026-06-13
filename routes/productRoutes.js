
const express = require('express')
const { getProductsController } = require('../controller/productController')

const rout = express.Router()


rout.get('/', getProductsController)

module.exports = rout