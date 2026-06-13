
const express = require('express')
const cors = require('cors')
const morgan = require('morgan')
const { PORT } = require('./config/shopify')
const productRoutes = require('./routes/productRoutes')

const app = express()

app.use(express.json())
app.use(cors())
app.use(morgan('dev'))



app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.use(express.static('public'))

app.use('/products', productRoutes)

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`)
})