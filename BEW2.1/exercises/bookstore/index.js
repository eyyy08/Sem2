const express = require('express')
const app = express()

const booksRoute = require('./routes/books')
const reviewsRoute = require('./routes/reviews')
const authorsRoute = require('./routes/authors')

app.use('/books', booksRoute)
app.use('/reviews', reviewsRoute)
app.use('/authors', authorsRoute)

const port = 3001

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`)
})