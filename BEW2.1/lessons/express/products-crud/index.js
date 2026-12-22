const express = require('express')
const app = express

const product_routes = require("./routes/productRoutes")

app.request("./products", product_routes)

const port = 3001
app.listen(port, () => {
    console.log(`Products API is hosted at http://localhost:${port}`)
})