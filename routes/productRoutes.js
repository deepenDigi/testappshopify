
const express = require('express')
const { getProductsController, getSingleProductController } = require('../controller/productController')

const rout = express.Router()


rout.get('/', getProductsController)
rout.get('/single', getSingleProductController)

module.exports = rout